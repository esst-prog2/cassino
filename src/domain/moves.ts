/**
 * Szabályos lépések generátora — IF "Szabályos lépések generátora".
 *
 * Fedett specifikáció:
 * - BR "Az ütés értékegyezése": a kijátszott kézlapok összege pontosan egyezik az elvitt
 *   asztali lapok összegével.
 * - BR "A kijátszott kézlapok összege legfeljebb 13": kivétel nélkül (11. döntés).
 * - BR "Az ütés kötelező, ha képezhető": ha van ütés, lerakás nem szerepel a kimenetben.
 * - BR "Ütés hiányában pontosan egy lap lerakása".
 * - BR "Egy akció pontosan egy cserét hajt végre": egy lépés pontosan egy asztali készletet
 *   visz el; ugyanaz a készlet más kézlap-részhalmazzal külön lépés (6. döntés).
 */

import type { Card, CardId } from './cards';
import { sumValues } from './cards';
import type { Move } from './types';

export const MAX_KEZLAP_OSSZEG = 13;
export const MAX_KEZLAP_DARAB = 3;

/** A kéz összes nem üres részhalmaza (legfeljebb 7 db háromlapos kéznél). */
export function kezReszhalmazok(kez: readonly Card[]): Card[][] {
  const out: Card[][] = [];
  const n = kez.length;
  for (let mask = 1; mask < 1 << n; mask++) {
    const subset: Card[] = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(kez[i] as Card);
    }
    if (subset.length <= MAX_KEZLAP_DARAB) out.push(subset);
  }
  return out;
}

/**
 * Az asztal összes nem üres részhalmaza, amelynek összege pontosan `cel`.
 * Pozitív kártyaértékek miatt a keresés korán levágható.
 */
export function asztaliKombinaciok(asztal: readonly Card[], cel: number): Card[][] {
  const eredmeny: Card[][] = [];
  const n = asztal.length;
  const aktual: Card[] = [];

  const bejar = (index: number, hatra: number): void => {
    if (hatra === 0) {
      if (aktual.length > 0) eredmeny.push(aktual.slice());
      return;
    }
    if (index >= n) return;
    for (let i = index; i < n; i++) {
      const lap = asztal[i] as Card;
      if (lap.value > hatra) continue;
      aktual.push(lap);
      bejar(i + 1, hatra - lap.value);
      aktual.pop();
    }
  };

  if (cel > 0) bejar(0, cel);
  return eredmeny;
}

/** Az adott kézhez és asztalhoz tartozó összes szabályos ütés. */
export function lehetsegesUtesek(kez: readonly Card[], asztal: readonly Card[]): Move[] {
  const utesek: Move[] = [];
  for (const reszhalmaz of kezReszhalmazok(kez)) {
    const osszeg = sumValues(reszhalmaz);
    if (osszeg > MAX_KEZLAP_OSSZEG) continue;
    for (const keszlet of asztaliKombinaciok(asztal, osszeg)) {
      utesek.push({
        kind: 'utes',
        kezlapok: reszhalmaz.map((c) => c.id),
        asztaliLapok: keszlet.map((c) => c.id),
      });
    }
  }
  return utesek;
}

/**
 * A kör összes szabályos lépése. Ha van ütés, kizárólag ütéseket ad vissza;
 * különben minden kézlap egylapos lerakását.
 */
export function legalMoves(kez: readonly Card[], asztal: readonly Card[]): Move[] {
  const utesek = lehetsegesUtesek(kez, asztal);
  if (utesek.length > 0) return utesek;
  return kez.map((lap): Move => ({ kind: 'lerakas', kezlap: lap.id }));
}

/** Stabil, összehasonlítható kulcs egy lépéshez — a lépések azonosságához. */
export function moveKey(move: Move): string {
  if (move.kind === 'lerakas') return `lerakas:${move.kezlap}`;
  const kez = [...move.kezlapok].sort().join(',');
  const asztal = [...move.asztaliLapok].sort().join(',');
  return `utes:${kez}|${asztal}`;
}

export function moveEquals(a: Move, b: Move): boolean {
  return moveKey(a) === moveKey(b);
}

export function containsMove(moves: readonly Move[], move: Move): boolean {
  const key = moveKey(move);
  return moves.some((m) => moveKey(m) === key);
}

/** Azok a kézlapok, amelyekkel legalább egy szabályos ütés képezhető. */
export function utesbenResztvevoKezlapok(moves: readonly Move[]): Set<CardId> {
  const out = new Set<CardId>();
  for (const m of moves) {
    if (m.kind === 'utes') m.kezlapok.forEach((id) => out.add(id));
  }
  return out;
}
