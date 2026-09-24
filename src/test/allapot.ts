/**
 * Teszt-fixture: tetszőleges, de mindig konzisztens (52 lapos) játékállapot építése.
 * A fel nem sorolt lapok automatikusan a talonba kerülnek, így a lapinvariáns mindig áll.
 */

import type { Card, CardId, GameState, PlayerId, ProfileId, TablaJegyzek } from '../domain';
import { cardById, fullDeck } from '../domain';

export interface AllapotLeiras {
  kezek?: Partial<Record<PlayerId, readonly CardId[]>>;
  asztal?: readonly CardId[];
  gyujtott?: Partial<Record<PlayerId, readonly CardId[]>>;
  talon?: readonly CardId[] | 'maradek' | 'ures';
  soronLevo?: PlayerId;
  utolsoUto?: PlayerId;
  leosztasKezdo?: PlayerId;
  profil?: ProfileId;
  jatszmaPontok?: Partial<Record<PlayerId, number>>;
  tablak?: readonly TablaJegyzek[];
  fazis?: GameState['fazis'];
  tablaUtan?: GameState['tablaUtan'];
  kezekFelfedve?: boolean;
  leosztasSorszam?: number;
}

function lapokbol(ids: readonly CardId[] | undefined): Card[] {
  return (ids ?? []).map(cardById);
}

export function keszitsAllapot(leiras: AllapotLeiras = {}): GameState {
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
    tablak: leiras.tablak ?? [],
    soronLevo,
    utolsoUto: leiras.utolsoUto ?? soronLevo,
    leosztasKezdo: leiras.leosztasKezdo ?? soronLevo,
    fazis: leiras.fazis ?? 'normal-akcio',
    tablaUtan: leiras.tablaUtan ?? null,
    kezekFelfedve: leiras.kezekFelfedve ?? false,
    akcioSzamlalo: 0,
    gyoztes: null,
    esemenyek: [],
  };
}

/** Rövid írásmód: `l('P1')` → pikk ász. */
export const l = (id: CardId): Card => cardById(id);
