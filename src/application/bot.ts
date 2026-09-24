/**
 * Gépi ellenfél — két szint: oktató és normál (10. döntés).
 *
 * Fedett specifikáció:
 * - BR "A gép csak a szabálymotor szerint szabályos lépést teszi meg".
 * - BR "A gép nem használ rejtett információt": a bemenet a `JatekosNezet`.
 * - BR "Az oktató szint reprodukálható prioritásokkal választ".
 * - BR "A normál szint értékelési szempontjai".
 * - A magyarázat a segítség kapcsolójához tartozik, nem a szinthez (12. döntés).
 */

import type { Card, CardId, Move, RandomSource } from '../domain';
import {
  KARO_10,
  PIKK_2,
  cardById,
  cardName,
  getProfile,
  isAce,
  isSpade,
  legalMoves,
  moveKey,
  sumValues,
} from '../domain';
import type { JatekosNezet } from './nezet';

export type BotSzint = 'oktato' | 'normal';

export const BOT_SZINTEK: readonly BotSzint[] = ['oktato', 'normal'] as const;

export interface BotMagyarazat {
  readonly fajta: 'utes' | 'lerakas';
  readonly kezlapok: readonly string[];
  readonly asztaliLapok: readonly string[];
  readonly osszeg: number;
  readonly tabla: boolean;
  readonly pontlapok: readonly string[];
  readonly indok: string;
}

export interface BotDontes {
  readonly move: Move;
  /** Csak bekapcsolt segítség és oktató szint mellett van magyarázat. */
  readonly magyarazat: BotMagyarazat | null;
}

export interface BotOpciok {
  readonly szint: BotSzint;
  readonly random: RandomSource;
  /** A segítség kapcsolójának állása — a magyarázat ettől függ, nem a szinttől. */
  readonly segitseg: boolean;
}

// ---------------------------------------------------------------------------
// Pontérték-segédek (a nézetből, rejtett információ nélkül)
// ---------------------------------------------------------------------------

function pontlapErtek(lap: Card, karo10Suly: number, pikk2Suly: number, aszSuly: number): number {
  if (lap.id === KARO_10) return karo10Suly;
  if (lap.id === PIKK_2) return pikk2Suly;
  if (isAce(lap)) return aszSuly;
  return 0;
}

function pontlapok(lapok: readonly Card[]): Card[] {
  return lapok.filter((l) => l.id === KARO_10 || l.id === PIKK_2 || isAce(l));
}

function lapokIdbol(ids: readonly CardId[]): Card[] {
  return ids.map(cardById);
}

function utesLapjai(nezet: JatekosNezet, move: Move): { kez: Card[]; asztal: Card[] } {
  if (move.kind === 'lerakas') {
    return { kez: lapokIdbol([move.kezlap]), asztal: [] };
  }
  return { kez: lapokIdbol(move.kezlapok), asztal: lapokIdbol(move.asztaliLapok) };
}

// ---------------------------------------------------------------------------
// Oktató szint: stabil, reprodukálható prioritások
// ---------------------------------------------------------------------------

interface Prioritas {
  readonly kulcsok: readonly number[];
  readonly move: Move;
}

function oktatoPrioritas(nezet: JatekosNezet, move: Move): Prioritas {
  const profil = getProfile(nezet.profil);
  const { kez, asztal } = utesLapjai(nezet, move);

  if (move.kind === 'lerakas') {
    const lap = kez[0] as Card;
    const pont = pontlapErtek(lap, profil.karo10, profil.pikk2, profil.aszonkent);
    // 1. ne adjunk oda pontlapot, 2. magas lapot nehezebb elvinni, 3. stabil kulcs.
    return { kulcsok: [pont === 0 ? 0 : 1, -lap.value], move };
  }

  const elvitt = [...kez, ...asztal];
  const tabla = asztal.length === nezet.asztal.length;
  const pontErtek = elvitt.reduce(
    (a, l) => a + pontlapErtek(l, profil.karo10, profil.pikk2, profil.aszonkent),
    0,
  );
  const pikkek = elvitt.filter(isSpade).length;
  // 1. tábla, 2. pontlap, 3. több lap, 4. több pikk — csökkenő fontosságban.
  return { kulcsok: [tabla ? 0 : 1, -pontErtek, -elvitt.length, -pikkek], move };
}

function osszehasonlit(a: Prioritas, b: Prioritas): number {
  const n = Math.max(a.kulcsok.length, b.kulcsok.length);
  for (let i = 0; i < n; i++) {
    const x = a.kulcsok[i] ?? 0;
    const y = b.kulcsok[i] ?? 0;
    if (x !== y) return x - y;
  }
  return moveKey(a.move) < moveKey(b.move) ? -1 : 1;
}

export function oktatoValasztas(nezet: JatekosNezet, lepesek: readonly Move[]): Move {
  const rendezett = lepesek.map((m) => oktatoPrioritas(nezet, m)).sort(osszehasonlit);
  return (rendezett[0] as Prioritas).move;
}

// ---------------------------------------------------------------------------
// Normál szint: heurisztikus értékelés
// ---------------------------------------------------------------------------

export function normalErtekeles(nezet: JatekosNezet, move: Move): number {
  const profil = getProfile(nezet.profil);
  const { kez, asztal } = utesLapjai(nezet, move);

  if (move.kind === 'lerakas') {
    const lap = kez[0] as Card;
    const odaadottPont = pontlapErtek(lap, profil.karo10, profil.pikk2, profil.aszonkent);
    const maradoAsztal = [...nezet.asztal, lap];
    // Kockázat: mekkora zsákmányt hagyunk az ellenfélnek a következő helyzetben.
    return -3 * odaadottPont - kovetkezoHelyzetKockazata(maradoAsztal, profil) - 0.05 * lap.value;
  }

  const elvitt = [...kez, ...asztal];
  const pontErtek = elvitt.reduce(
    (a, l) => a + pontlapErtek(l, profil.karo10, profil.pikk2, profil.aszonkent),
    0,
  );
  const maradoAsztal = nezet.asztal.filter((l) => !asztal.some((a) => a.id === l.id));
  const tabla = maradoAsztal.length === 0;

  return (
    3 * pontErtek +
    2.5 * (tabla ? profil.tablankent : 0) +
    0.35 * elvitt.length +
    0.5 * elvitt.filter(isSpade).length -
    kovetkezoHelyzetKockazata(maradoAsztal, profil)
  );
}

/** Sekély kockázatbecslés: mit hagyunk az asztalon az ellenfélnek. */
function kovetkezoHelyzetKockazata(
  asztal: readonly Card[],
  profil: ReturnType<typeof getProfile>,
): number {
  if (asztal.length === 0) return 0;
  const pontErtek = asztal.reduce(
    (a, l) => a + pontlapErtek(l, profil.karo10, profil.pikk2, profil.aszonkent),
    0,
  );
  const konnyenElviheto = sumValues(asztal) <= 13 ? 1 : 0;
  return 0.9 * pontErtek + 0.12 * asztal.length + 0.4 * konnyenElviheto;
}

export function normalValasztas(
  nezet: JatekosNezet,
  lepesek: readonly Move[],
  random: RandomSource,
): Move {
  let legjobb = -Infinity;
  let jeloltek: Move[] = [];
  for (const m of lepesek) {
    const ertek = Math.round(normalErtekeles(nezet, m) * 1000) / 1000;
    if (ertek > legjobb) {
      legjobb = ertek;
      jeloltek = [m];
    } else if (ertek === legjobb) {
      jeloltek.push(m);
    }
  }
  jeloltek.sort((a, b) => (moveKey(a) < moveKey(b) ? -1 : 1));
  // Azonos értékelésű lépések közül változatosan választ.
  return jeloltek[Math.floor(random.next() * jeloltek.length)] as Move;
}

// ---------------------------------------------------------------------------
// Döntés
// ---------------------------------------------------------------------------

function magyarazatot(nezet: JatekosNezet, move: Move): BotMagyarazat {
  const { kez, asztal } = utesLapjai(nezet, move);
  if (move.kind === 'lerakas') {
    const lap = kez[0] as Card;
    return {
      fajta: 'lerakas',
      kezlapok: [cardName(lap)],
      asztaliLapok: [],
      osszeg: lap.value,
      tabla: false,
      pontlapok: [],
      indok: 'nincs-utes',
    };
  }
  const elvitt = [...kez, ...asztal];
  const tabla = asztal.length === nezet.asztal.length;
  return {
    fajta: 'utes',
    kezlapok: kez.map(cardName),
    asztaliLapok: asztal.map(cardName),
    osszeg: sumValues(kez),
    tabla,
    pontlapok: pontlapok(elvitt).map(cardName),
    indok: tabla ? 'tabla' : 'ertekegyezes',
  };
}

/**
 * A bot döntése. A választott lépés MINDIG szerepel a szabálymotor `legalMoves`
 * kimenetében; a bemenet kizárólag a szűrt játékosnézet.
 */
export function botLepes(nezet: JatekosNezet, opciok: BotOpciok): BotDontes {
  const lepesek = legalMoves(nezet.kez, nezet.asztal);
  if (lepesek.length === 0) {
    throw new Error('A gépi ellenfélnek nincs szabályos lépése.');
  }
  const move =
    opciok.szint === 'oktato'
      ? oktatoValasztas(nezet, lepesek)
      : normalValasztas(nezet, lepesek, opciok.random);

  const magyarazat =
    opciok.segitseg && opciok.szint === 'oktato' ? magyarazatot(nezet, move) : null;
  return { move, magyarazat };
}
