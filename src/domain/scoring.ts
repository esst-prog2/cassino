/**
 * Pontszámító — IF "Pontszámító", E "Pontbontás".
 *
 * Fedett specifikáció:
 * - BR "Klasszikus magyar 3+1 pontozás" / "Alternatív magyar 2+2 pontozás".
 * - BR "Többségi holtversenyért nem jár pont": kizárólag a kártyatöbbségre (26–26).
 *   Pikktöbbségi holtverseny nem állhat elő (13 pikk, páratlan) — nincs rá ág.
 * - E "Pontbontás": biztos pont az, amit a leosztás hátralévő részében már nem lehet elvenni;
 *   a kártyatöbbség 27 lapnál, a pikktöbbség 7 pikknél válik visszavonhatatlanná.
 */

import type { Card } from './cards';
import { KARO_10, PIKK_2, isAce, isSpade } from './cards';
import type { ProfileId, ScoringProfile } from './profiles';
import { GYOZELMI_KUSZOB, getProfile } from './profiles';
import type { GameState, PlayerId } from './types';
import { masikJatekos } from './types';

export type PontKategoria =
  'kartyatobbseg' | 'pikktobbseg' | 'karo10' | 'pikk2' | 'aszok' | 'tablak';

export interface PontTetel {
  readonly kategoria: PontKategoria;
  readonly cimke: string;
  readonly pont: number;
  /** Biztos-e már: a leosztás hátralévő részében nem vehető el. */
  readonly biztos: boolean;
  readonly reszletek: string;
}

export interface Pontbontas {
  readonly jatekos: PlayerId;
  readonly tetelek: readonly PontTetel[];
  readonly osszesen: number;
  readonly biztos: number;
  readonly lapszam: number;
  readonly pikkszam: number;
  readonly tablaszam: number;
}

const KATEGORIA_CIMKE: Record<PontKategoria, string> = {
  kartyatobbseg: 'Most cards',
  pikktobbseg: 'Most spades',
  karo10: 'Ten of diamonds',
  pikk2: 'Two of spades',
  aszok: 'Aces',
  tablak: 'Sweeps',
};

export interface GyujtottOsszesito {
  readonly lapszam: number;
  readonly pikkszam: number;
  readonly aszok: number;
  readonly karo10: boolean;
  readonly pikk2: boolean;
}

export function osszesit(lapok: readonly Card[]): GyujtottOsszesito {
  let pikkszam = 0;
  let aszok = 0;
  let karo10 = false;
  let pikk2 = false;
  for (const lap of lapok) {
    if (isSpade(lap)) pikkszam++;
    if (isAce(lap)) aszok++;
    if (lap.id === KARO_10) karo10 = true;
    if (lap.id === PIKK_2) pikk2 = true;
  }
  return { lapszam: lapok.length, pikkszam, aszok, karo10, pikk2 };
}

export interface PontozasBemenet {
  readonly gyujtott: Readonly<Record<PlayerId, readonly Card[]>>;
  readonly tablak: Readonly<Record<PlayerId, number>>;
  readonly profil: ProfileId;
  /** Lezárt leosztásnál minden kategória eldőlt. */
  readonly leosztasLezarult: boolean;
}

function tobbsegiTetel(
  kategoria: 'kartyatobbseg' | 'pikktobbseg',
  sajat: number,
  ellenfel: number,
  suly: number,
  biztosKuszob: number,
  lezarult: boolean,
  egyseg: string,
): PontTetel {
  const vezet = sajat > ellenfel;
  const holtverseny = sajat === ellenfel;
  const mar_eldolt = sajat >= biztosKuszob;
  const pont = lezarult ? (vezet ? suly : 0) : mar_eldolt ? suly : 0;
  const biztos = mar_eldolt || (lezarult && vezet);
  let reszletek: string;
  if (lezarult) {
    reszletek = holtverseny
      ? `${sajat}–${ellenfel} ${egyseg}: a tie, so no points`
      : vezet
        ? `${sajat}–${ellenfel} ${egyseg}: more`
        : `${sajat}–${ellenfel} ${egyseg}: fewer`;
  } else if (mar_eldolt) {
    reszletek = `${sajat} ${egyseg}: secured`;
  } else {
    reszletek = `${sajat} ${egyseg}: not decided yet`;
  }
  return { kategoria, cimke: KATEGORIA_CIMKE[kategoria], pont, biztos, reszletek };
}

function bontasEgyFelnek(
  jatekos: PlayerId,
  sajat: GyujtottOsszesito,
  ellenfel: GyujtottOsszesito,
  tablaszam: number,
  profil: ScoringProfile,
  lezarult: boolean,
): Pontbontas {
  const tetelek: PontTetel[] = [
    tobbsegiTetel(
      'kartyatobbseg',
      sajat.lapszam,
      ellenfel.lapszam,
      profil.kartyatobbseg,
      27,
      lezarult,
      'cards',
    ),
    tobbsegiTetel(
      'pikktobbseg',
      sajat.pikkszam,
      ellenfel.pikkszam,
      profil.pikktobbseg,
      7,
      lezarult,
      'spades',
    ),
    {
      kategoria: 'karo10',
      cimke: KATEGORIA_CIMKE.karo10,
      pont: sajat.karo10 ? profil.karo10 : 0,
      biztos: sajat.karo10,
      reszletek: sajat.karo10 ? 'captured' : 'not captured',
    },
    {
      kategoria: 'pikk2',
      cimke: KATEGORIA_CIMKE.pikk2,
      pont: sajat.pikk2 ? profil.pikk2 : 0,
      biztos: sajat.pikk2,
      reszletek: sajat.pikk2 ? 'captured' : 'not captured',
    },
    {
      kategoria: 'aszok',
      cimke: KATEGORIA_CIMKE.aszok,
      pont: sajat.aszok * profil.aszonkent,
      biztos: true,
      reszletek: `${sajat.aszok} ${sajat.aszok === 1 ? 'ace' : 'aces'}`,
    },
    {
      kategoria: 'tablak',
      cimke: KATEGORIA_CIMKE.tablak,
      pont: tablaszam * profil.tablankent,
      biztos: true,
      reszletek: `${tablaszam} ${tablaszam === 1 ? 'sweep' : 'sweeps'}`,
    },
  ];

  const osszesen = tetelek.reduce((a, t) => a + t.pont, 0);
  const biztos = tetelek.reduce((a, t) => a + (t.biztos ? t.pont : 0), 0);
  return {
    jatekos,
    tetelek,
    osszesen,
    biztos,
    lapszam: sajat.lapszam,
    pikkszam: sajat.pikkszam,
    tablaszam,
  };
}

export function pontoz(bemenet: PontozasBemenet): Record<PlayerId, Pontbontas> {
  const profil = getProfile(bemenet.profil);
  const ember = osszesit(bemenet.gyujtott.ember);
  const gep = osszesit(bemenet.gyujtott.gep);
  return {
    ember: bonts('ember', ember, gep, bemenet, profil),
    gep: bonts('gep', gep, ember, bemenet, profil),
  };
}

function bonts(
  jatekos: PlayerId,
  sajat: GyujtottOsszesito,
  ellenfel: GyujtottOsszesito,
  bemenet: PontozasBemenet,
  profil: ScoringProfile,
): Pontbontas {
  return bontasEgyFelnek(
    jatekos,
    sajat,
    ellenfel,
    bemenet.tablak[jatekos],
    profil,
    bemenet.leosztasLezarult,
  );
}

/** Egy játékállapotból közvetlenül számított pontbontás. */
export function pontbontasAllapotbol(
  state: GameState,
  leosztasLezarult = state.fazis === 'pontozva' || state.fazis === 'jatszma-vege',
): Record<PlayerId, Pontbontas> {
  return pontoz({
    gyujtott: state.gyujtott,
    tablak: {
      ember: state.tablak.filter((t) => t.jatekos === 'ember').length,
      gep: state.tablak.filter((t) => t.jatekos === 'gep').length,
    },
    profil: state.profil,
    leosztasLezarult,
  });
}

/**
 * Halmozott biztos pont: a korábbi leosztások lezárt pontjai plusz a folyó leosztás
 * biztos pontjai. A győzelmi bemondás feltétele ezen a számon áll.
 *
 * Lezárt leosztásnál a leosztás pontjai már beépültek a játszmapontokba, ezért ott nem
 * számítjuk kétszer (`leosztasPontozva`).
 */
export function halmozottBiztosPont(state: GameState, jatekos: PlayerId): number {
  if (state.leosztasPontozva) return state.jatszmaPontok[jatekos];
  const bontas = pontbontasAllapotbol(state);
  return state.jatszmaPontok[jatekos] + bontas[jatekos].biztos;
}

export function bemondhato(state: GameState, jatekos: PlayerId): boolean {
  if (state.gyoztes !== null) return false;
  return halmozottBiztosPont(state, jatekos) >= GYOZELMI_KUSZOB;
}

export function ellenfelPont(state: GameState, jatekos: PlayerId): number {
  return halmozottBiztosPont(state, masikJatekos(jatekos));
}
