/**
 * Az aktív játszma szerializálása és sémaellenőrzött visszatöltése.
 *
 * BR "Nem biztonságosan betölthető mentés nem kerül alkalmazásra": a visszatöltés
 * ellenőrzi az 52 lapos invariánst és minden mezőt; hiba esetén `null`-t ad, és a hívó
 * nem futtat részleges állapotot.
 */

import type { Card, CardId, GameState, PlayerId, ProfileId } from '../domain';
import { isProfileId, tryCardById } from '../domain';

export const JATSZMA_MENTES_VERZIO = 1;

export interface MentettJatszma {
  readonly profil: ProfileId;
  readonly jatszmaPontok: Record<PlayerId, number>;
  readonly leosztasSorszam: number;
  readonly talon: readonly CardId[];
  readonly kezek: Record<PlayerId, readonly CardId[]>;
  readonly asztal: readonly CardId[];
  readonly gyujtott: Record<PlayerId, readonly CardId[]>;
  readonly tablak: readonly { jatekos: PlayerId; akcioSorszam: number }[];
  readonly soronLevo: PlayerId;
  readonly utolsoUto: PlayerId;
  readonly leosztasKezdo: PlayerId;
  readonly fazis: GameState['fazis'];
  readonly leosztasPontozva: boolean;
  readonly tablaUtan: GameState['tablaUtan'];
  readonly kezekFelfedve: boolean;
  readonly akcioSzamlalo: number;
  readonly gyoztes: PlayerId | null;
}

const FAZISOK = ['normal-akcio', 'tabla-utani-akcio', 'pontozva', 'jatszma-vege'];

const idk = (lapok: readonly Card[]): CardId[] => lapok.map((c) => c.id);

export function jatszmaMentesse(state: GameState): MentettJatszma {
  return {
    profil: state.profil,
    jatszmaPontok: { ...state.jatszmaPontok },
    leosztasSorszam: state.leosztasSorszam,
    talon: idk(state.talon),
    kezek: { ember: idk(state.kezek.ember), gep: idk(state.kezek.gep) },
    asztal: idk(state.asztal),
    gyujtott: { ember: idk(state.gyujtott.ember), gep: idk(state.gyujtott.gep) },
    tablak: state.tablak.map((t) => ({ jatekos: t.jatekos, akcioSorszam: t.akcioSorszam })),
    soronLevo: state.soronLevo,
    utolsoUto: state.utolsoUto,
    leosztasKezdo: state.leosztasKezdo,
    fazis: state.fazis,
    leosztasPontozva: state.leosztasPontozva,
    tablaUtan: state.tablaUtan,
    kezekFelfedve: state.kezekFelfedve,
    akcioSzamlalo: state.akcioSzamlalo,
    gyoztes: state.gyoztes,
  };
}

function jatekos(ertek: unknown): PlayerId | null {
  return ertek === 'ember' || ertek === 'gep' ? ertek : null;
}

function lapLista(ertek: unknown): Card[] | null {
  if (!Array.isArray(ertek)) return null;
  const out: Card[] = [];
  for (const id of ertek) {
    if (typeof id !== 'string') return null;
    const lap = tryCardById(id);
    if (!lap) return null;
    out.push(lap);
  }
  return out;
}

/** Sémaellenőrzött visszatöltés; `null`, ha a mentés nem alkalmazható. */
export function jatszmaVisszatoltes(adat: unknown): GameState | null {
  if (typeof adat !== 'object' || adat === null) return null;
  const m = adat as Record<string, unknown>;

  if (!isProfileId(m.profil)) return null;
  const soronLevo = jatekos(m.soronLevo);
  const utolsoUto = jatekos(m.utolsoUto);
  const leosztasKezdo = jatekos(m.leosztasKezdo);
  if (!soronLevo || !utolsoUto || !leosztasKezdo) return null;
  if (typeof m.fazis !== 'string' || !FAZISOK.includes(m.fazis)) return null;
  if (typeof m.leosztasSorszam !== 'number' || m.leosztasSorszam < 1) return null;
  if (typeof m.akcioSzamlalo !== 'number' || m.akcioSzamlalo < 0) return null;
  if (typeof m.kezekFelfedve !== 'boolean') return null;
  if (typeof m.leosztasPontozva !== 'boolean') return null;

  const pontok = m.jatszmaPontok as Record<string, unknown> | undefined;
  if (
    !pontok ||
    typeof pontok.ember !== 'number' ||
    typeof pontok.gep !== 'number' ||
    pontok.ember < 0 ||
    pontok.gep < 0
  ) {
    return null;
  }

  const kezek = m.kezek as Record<string, unknown> | undefined;
  const gyujtott = m.gyujtott as Record<string, unknown> | undefined;
  if (!kezek || !gyujtott) return null;

  const talon = lapLista(m.talon);
  const emberKez = lapLista(kezek.ember);
  const gepKez = lapLista(kezek.gep);
  const asztal = lapLista(m.asztal);
  const emberGyujtott = lapLista(gyujtott.ember);
  const gepGyujtott = lapLista(gyujtott.gep);
  if (!talon || !emberKez || !gepKez || !asztal || !emberGyujtott || !gepGyujtott) return null;

  const osszes = [...talon, ...emberKez, ...gepKez, ...asztal, ...emberGyujtott, ...gepGyujtott];
  if (osszes.length !== 52 || new Set(osszes.map((c) => c.id)).size !== 52) return null;

  if (!Array.isArray(m.tablak)) return null;
  const tablak: { jatekos: PlayerId; akcioSorszam: number }[] = [];
  for (const t of m.tablak) {
    if (typeof t !== 'object' || t === null) return null;
    const rekord = t as Record<string, unknown>;
    const ki = jatekos(rekord.jatekos);
    if (!ki || typeof rekord.akcioSorszam !== 'number') return null;
    tablak.push({ jatekos: ki, akcioSorszam: rekord.akcioSorszam });
  }

  let tablaUtan: GameState['tablaUtan'] = null;
  if (m.tablaUtan !== null && m.tablaUtan !== undefined) {
    const t = m.tablaUtan as Record<string, unknown>;
    const keszito = jatekos(t.tablaKeszito);
    const valaszolo = jatekos(t.valaszolo);
    if (!keszito || !valaszolo || typeof t.felhasznaltAkciok !== 'number') return null;
    tablaUtan = { tablaKeszito: keszito, valaszolo, felhasznaltAkciok: t.felhasznaltAkciok };
  }

  const gyoztes = m.gyoztes === null || m.gyoztes === undefined ? null : jatekos(m.gyoztes);
  if (m.gyoztes !== null && m.gyoztes !== undefined && gyoztes === null) return null;

  return {
    version: 1,
    profil: m.profil,
    jatszmaPontok: { ember: pontok.ember, gep: pontok.gep },
    leosztasSorszam: m.leosztasSorszam,
    talon,
    kezek: { ember: emberKez, gep: gepKez },
    asztal,
    gyujtott: { ember: emberGyujtott, gep: gepGyujtott },
    tablak,
    soronLevo,
    utolsoUto,
    leosztasKezdo,
    fazis: m.fazis as GameState['fazis'],
    leosztasPontozva: m.leosztasPontozva,
    tablaUtan,
    kezekFelfedve: m.kezekFelfedve,
    akcioSzamlalo: m.akcioSzamlalo,
    gyoztes,
    esemenyek: [],
  };
}
