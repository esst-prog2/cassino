/**
 * A négy helyi rekord tárolói egy helyen. A rekordok egymástól függetlenül
 * olvashatók, írhatók és — a tanulási előrehaladás külön is — törölhetők.
 */

import type { Beallitasok, TanulasiElorehaladas } from '../application';
import { ervenyesBeallitasok, ervenyesElorehaladas } from '../application';
import type { GameState } from '../domain';
import { JATSZMA_MENTES_VERZIO, jatszmaMentesse, jatszmaVisszatoltes } from './jatszmaMentes';
import type { HelyiTar } from './tarolo';
import type { VerziozottTarolo } from './tarolo';
import { bongeszoTar, torolMindenHelyiAdatot, verziozottTarolo } from './tarolo';

export * from './tarolo';
export * from './jatszmaMentes';

export interface Statisztika {
  readonly verzio: 1;
  readonly jatszottJatszmak: number;
  readonly nyertJatszmak: number;
  readonly osszesTabla: number;
}

export const URES_STATISZTIKA: Statisztika = {
  verzio: 1,
  jatszottJatszmak: 0,
  nyertJatszmak: 0,
  osszesTabla: 0,
};

export function ervenyesStatisztika(ertek: unknown): Statisztika | null {
  if (typeof ertek !== 'object' || ertek === null) return null;
  const s = ertek as Record<string, unknown>;
  if (s.verzio !== 1) return null;
  for (const mezo of ['jatszottJatszmak', 'nyertJatszmak', 'osszesTabla']) {
    if (typeof s[mezo] !== 'number' || (s[mezo] as number) < 0) return null;
  }
  return {
    verzio: 1,
    jatszottJatszmak: s.jatszottJatszmak as number,
    nyertJatszmak: s.nyertJatszmak as number,
    osszesTabla: s.osszesTabla as number,
  };
}

export interface Tarolok {
  readonly elerheto: boolean;
  readonly jatszma: VerziozottTarolo<GameState>;
  readonly beallitasok: VerziozottTarolo<Beallitasok>;
  readonly tanulas: VerziozottTarolo<TanulasiElorehaladas>;
  readonly statisztika: VerziozottTarolo<Statisztika>;
  /** Minden helyi adat törlése egyetlen megerősített művelettel. */
  torolMindent(): void;
}

export function keszitsTarolokat(tar: HelyiTar | null = bongeszoTar()): Tarolok {
  return {
    elerheto: tar !== null,
    jatszma: verziozottTarolo<GameState>(tar, {
      tipus: 'jatszma',
      aktualisVerzio: JATSZMA_MENTES_VERZIO,
      ellenorzo: jatszmaVisszatoltes,
      szerializalo: jatszmaMentesse,
    }),
    beallitasok: verziozottTarolo<Beallitasok>(tar, {
      tipus: 'beallitasok',
      aktualisVerzio: 1,
      ellenorzo: ervenyesBeallitasok,
    }),
    tanulas: verziozottTarolo<TanulasiElorehaladas>(tar, {
      tipus: 'tanulas',
      aktualisVerzio: 1,
      ellenorzo: ervenyesElorehaladas,
    }),
    statisztika: verziozottTarolo<Statisztika>(tar, {
      tipus: 'statisztika',
      aktualisVerzio: 1,
      ellenorzo: ervenyesStatisztika,
    }),
    torolMindent: () => torolMindenHelyiAdatot(tar),
  };
}
