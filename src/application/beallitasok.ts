/**
 * Beállítások — a szabályprofil, a gépi nehézségi szint és a segítség kapcsolója.
 *
 * Fedett specifikáció:
 * - BR "Az alapértelmezett profil a magyar 3+1".
 * - BR "A segítség bármikor ki- és bekapcsolható": alapértelmezésben BE, és FÜGGETLEN
 *   a gépi nehézségi szinttől (12. döntés).
 * - BR "Aktív játszma pontozási profilja nem módosítható".
 */

import type { ProfileId } from '../domain';
import { ALAPERTELMEZETT_PROFIL, isProfileId } from '../domain';
import type { BotSzint } from './bot';

export interface Beallitasok {
  readonly verzio: 1;
  readonly profil: ProfileId;
  readonly botSzint: BotSzint;
  readonly segitseg: boolean;
}

export const ALAP_BEALLITASOK: Beallitasok = {
  verzio: 1,
  profil: ALAPERTELMEZETT_PROFIL,
  botSzint: 'oktato',
  segitseg: true,
};

export function ervenyesBeallitasok(ertek: unknown): Beallitasok | null {
  if (typeof ertek !== 'object' || ertek === null) return null;
  const b = ertek as Record<string, unknown>;
  if (b.verzio !== 1) return null;
  if (!isProfileId(b.profil)) return null;
  if (b.botSzint !== 'oktato' && b.botSzint !== 'normal') return null;
  if (typeof b.segitseg !== 'boolean') return null;
  return { verzio: 1, profil: b.profil, botSzint: b.botSzint, segitseg: b.segitseg };
}
