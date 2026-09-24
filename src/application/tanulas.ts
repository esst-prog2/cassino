/**
 * Tanulási előrehaladás — E "Tanulási előrehaladás",
 * BR "A teljesített lecke oldja fel a következő tanulási lépést".
 *
 * A rekord külön törölhető a többi helyi adattól (`guided-learning` · Előrehaladás törlése).
 */

import type { Lecke } from '../content/leckek';
import { LECKEK } from '../content/leckek';

export interface TanulasiElorehaladas {
  readonly verzio: 1;
  readonly teljesitettLeckek: readonly string[];
  readonly igenybeVettSegitsegek: number;
  readonly segitsegNelkulBefejezettJatszmak: number;
}

export const URES_ELOREHALADAS: TanulasiElorehaladas = {
  verzio: 1,
  teljesitettLeckek: [],
  igenybeVettSegitsegek: 0,
  segitsegNelkulBefejezettJatszmak: 0,
};

export function ervenyesElorehaladas(ertek: unknown): TanulasiElorehaladas | null {
  if (typeof ertek !== 'object' || ertek === null) return null;
  const e = ertek as Record<string, unknown>;
  if (e.verzio !== 1) return null;
  if (
    !Array.isArray(e.teljesitettLeckek) ||
    !e.teljesitettLeckek.every((x) => typeof x === 'string')
  )
    return null;
  if (typeof e.igenybeVettSegitsegek !== 'number') return null;
  if (typeof e.segitsegNelkulBefejezettJatszmak !== 'number') return null;
  return {
    verzio: 1,
    teljesitettLeckek: e.teljesitettLeckek as string[],
    igenybeVettSegitsegek: e.igenybeVettSegitsegek,
    segitsegNelkulBefejezettJatszmak: e.segitsegNelkulBefejezettJatszmak,
  };
}

export function leckeTeljesitve(
  elorehaladas: TanulasiElorehaladas,
  leckeId: string,
): TanulasiElorehaladas {
  if (elorehaladas.teljesitettLeckek.includes(leckeId)) return elorehaladas;
  return {
    ...elorehaladas,
    teljesitettLeckek: [...elorehaladas.teljesitettLeckek, leckeId],
  };
}

export function segitsegetKert(elorehaladas: TanulasiElorehaladas): TanulasiElorehaladas {
  return { ...elorehaladas, igenybeVettSegitsegek: elorehaladas.igenybeVettSegitsegek + 1 };
}

export function jatszmaBefejezve(
  elorehaladas: TanulasiElorehaladas,
  segitsegVoltBekapcsolva: boolean,
): TanulasiElorehaladas {
  if (segitsegVoltBekapcsolva) return elorehaladas;
  return {
    ...elorehaladas,
    segitsegNelkulBefejezettJatszmak: elorehaladas.segitsegNelkulBefejezettJatszmak + 1,
  };
}

export type LeckeAllapot = 'zarolt' | 'elerheto' | 'teljesitve';

/** Lineáris tanulási út: az előző lecke teljesítése oldja fel a következőt. */
export function leckeAllapota(elorehaladas: TanulasiElorehaladas, lecke: Lecke): LeckeAllapot {
  if (elorehaladas.teljesitettLeckek.includes(lecke.id)) return 'teljesitve';
  const elozo = LECKEK.find((l) => l.sorrend === lecke.sorrend - 1);
  if (!elozo) return 'elerheto';
  return elorehaladas.teljesitettLeckek.includes(elozo.id) ? 'elerheto' : 'zarolt';
}

export function kovetkezoElerhetoLecke(elorehaladas: TanulasiElorehaladas): Lecke | undefined {
  return [...LECKEK]
    .sort((a, b) => a.sorrend - b.sorrend)
    .find((l) => leckeAllapota(elorehaladas, l) === 'elerheto');
}
