/**
 * Deklaratív játékállapot-építő. A lecke-forgatókönyvek és a tesztek ugyanezt használják,
 * így a leckék állapotai ugyanazon a szabálymotoron értelmeződnek — IF "Lecke-forgatókönyv formátum".
 */

import type { Card, CardId } from './cards';
import { cardById, fullDeck } from './cards';
import type { ProfileId } from './profiles';
import type { GameState, PlayerId, TablaJegyzek } from './types';

export interface AllapotLeiras {
  readonly kezek?: Partial<Record<PlayerId, readonly CardId[]>>;
  readonly asztal?: readonly CardId[];
  readonly gyujtott?: Partial<Record<PlayerId, readonly CardId[]>>;
  /** Konkrét lapok, `'ures'` (nincs több lap), vagy elhagyva: minden fel nem használt lap. */
  readonly talon?: readonly CardId[] | 'ures';
  readonly soronLevo?: PlayerId;
  readonly utolsoUto?: PlayerId;
  readonly leosztasKezdo?: PlayerId;
  readonly profil?: ProfileId;
  readonly jatszmaPontok?: Partial<Record<PlayerId, number>>;
  readonly tablak?: Partial<Record<PlayerId, number>>;
  readonly fazis?: GameState['fazis'];
  readonly leosztasPontozva?: boolean;
  readonly tablaUtan?: GameState['tablaUtan'];
  readonly kezekFelfedve?: boolean;
  readonly leosztasSorszam?: number;
}

function lapokbol(ids: readonly CardId[] | undefined): Card[] {
  return (ids ?? []).map(cardById);
}

function tablaJegyzekek(tablak: AllapotLeiras['tablak']): TablaJegyzek[] {
  const out: TablaJegyzek[] = [];
  let sorszam = 0;
  for (const jatekos of ['ember', 'gep'] as PlayerId[]) {
    for (let i = 0; i < (tablak?.[jatekos] ?? 0); i++) {
      out.push({ jatekos, akcioSorszam: ++sorszam });
    }
  }
  return out;
}

export function epitsAllapotot(leiras: AllapotLeiras = {}): GameState {
  const emberKez = lapokbol(leiras.kezek?.ember);
  const gepKez = lapokbol(leiras.kezek?.gep);
  const asztal = lapokbol(leiras.asztal);
  const emberGyujtott = lapokbol(leiras.gyujtott?.ember);
  const gepGyujtott = lapokbol(leiras.gyujtott?.gep);

  const hasznalt = new Set(
    [...emberKez, ...gepKez, ...asztal, ...emberGyujtott, ...gepGyujtott].map((c) => c.id),
  );

  let talon: Card[];
  if (leiras.talon === 'ures') talon = [];
  else if (Array.isArray(leiras.talon)) talon = lapokbol(leiras.talon);
  else talon = fullDeck().filter((c) => !hasznalt.has(c.id));

  const soronLevo = leiras.soronLevo ?? 'ember';

  return {
    version: 1,
    profil: leiras.profil ?? '3+1',
    jatszmaPontok: {
      ember: leiras.jatszmaPontok?.ember ?? 0,
      gep: leiras.jatszmaPontok?.gep ?? 0,
    },
    leosztasSorszam: leiras.leosztasSorszam ?? 1,
    talon,
    kezek: { ember: emberKez, gep: gepKez },
    asztal,
    gyujtott: { ember: emberGyujtott, gep: gepGyujtott },
    tablak: tablaJegyzekek(leiras.tablak),
    soronLevo,
    utolsoUto: leiras.utolsoUto ?? soronLevo,
    leosztasKezdo: leiras.leosztasKezdo ?? soronLevo,
    fazis: leiras.fazis ?? 'normal-akcio',
    leosztasPontozva: leiras.leosztasPontozva ?? leiras.fazis === 'pontozva',
    tablaUtan: leiras.tablaUtan ?? null,
    kezekFelfedve: leiras.kezekFelfedve ?? false,
    akcioSzamlalo: 0,
    gyoztes: null,
    esemenyek: [],
  };
}

/** A leírásban hivatkozott összes lap — érvényesség-ellenőrzéshez. */
export function leirasLapjai(leiras: AllapotLeiras): CardId[] {
  const talon = Array.isArray(leiras.talon) ? leiras.talon : [];
  return [
    ...(leiras.kezek?.ember ?? []),
    ...(leiras.kezek?.gep ?? []),
    ...(leiras.asztal ?? []),
    ...(leiras.gyujtott?.ember ?? []),
    ...(leiras.gyujtott?.gep ?? []),
    ...talon,
  ];
}
