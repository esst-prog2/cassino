/**
 * A magyar Kaszinó szabálymotorja: osztás, parancsvalidáció, tiszta reducer, körmenet,
 * leosztás- és játszmakezelés — IF "Parancs–esemény reducer", SM "A leosztás körmenete",
 * SM "A játszma életciklusa".
 *
 * A modul nem importál böngésző- vagy React-API-t.
 */

import type { Card, CardId } from './cards';
import { cardById, fullDeck, sumValues } from './cards';
import { lehetsegesUtesek, legalMoves } from './moves';
import type { ProfileId } from './profiles';
import { ALAPERTELMEZETT_PROFIL } from './profiles';
import type { RandomSource } from './random';
import { shuffle } from './random';
import { pontbontasAllapotbol, bemondhato } from './scoring';
import type {
  Command,
  CommandResult,
  GameEvent,
  GameState,
  LeosztasSzakasz,
  Move,
  PlayerId,
  ReasonCode,
} from './types';
import { masikJatekos } from './types';

export const KEZMERET = 3;
export const ASZTALI_NYITOLAPOK = 4;

export interface UjJatszmaOpciok {
  readonly random: RandomSource;
  readonly profil?: ProfileId;
  /** Tesztekhez: a sorsolt kezdő felülírása. */
  readonly kezdo?: PlayerId;
}

function kezPar(
  a: PlayerId,
  aLapok: readonly Card[],
  b: PlayerId,
  bLapok: readonly Card[],
): Record<PlayerId, readonly Card[]> {
  const out: Record<PlayerId, readonly Card[]> = { ember: [], gep: [] };
  out[a] = aLapok;
  out[b] = bLapok;
  return out;
}

function uresAllapot(profil: ProfileId): GameState {
  return {
    version: 1,
    profil,
    jatszmaPontok: { ember: 0, gep: 0 },
    leosztasSorszam: 0,
    talon: [],
    kezek: { ember: [], gep: [] },
    asztal: [],
    gyujtott: { ember: [], gep: [] },
    tablak: [],
    soronLevo: 'ember',
    utolsoUto: 'ember',
    leosztasKezdo: 'ember',
    fazis: 'normal-akcio',
    leosztasPontozva: false,
    tablaUtan: null,
    kezekFelfedve: false,
    akcioSzamlalo: 0,
    gyoztes: null,
    esemenyek: [],
  };
}

/**
 * Új játszma: megkevert 52 lapos pakli, három-három kézlap, négy nyílt asztali lap,
 * az első leosztás kezdője sorsolással. Osztói szerep nincs.
 */
export function ujJatszma(opciok: UjJatszmaOpciok): GameState {
  const profil = opciok.profil ?? ALAPERTELMEZETT_PROFIL;
  const kezdo: PlayerId = opciok.kezdo ?? (opciok.random.next() < 0.5 ? 'ember' : 'gep');
  const alap = uresAllapot(profil);
  const indulas: GameEvent = { type: 'jatszma-indult', kezdo, profil };
  return oszdALeosztast({ ...alap, esemenyek: [indulas] }, kezdo, opciok.random);
}

/** Egy új leosztás kiosztása a játszmán belül. */
function oszdALeosztast(state: GameState, kezdo: PlayerId, random: RandomSource): GameState {
  const pakli = shuffle(fullDeck(), random);
  const kezdoKez = pakli.slice(0, KEZMERET);
  const masodikKez = pakli.slice(KEZMERET, 2 * KEZMERET);
  const asztal = pakli.slice(2 * KEZMERET, 2 * KEZMERET + ASZTALI_NYITOLAPOK);
  const talon = pakli.slice(2 * KEZMERET + ASZTALI_NYITOLAPOK);
  const masik = masikJatekos(kezdo);
  const leosztasSorszam = state.leosztasSorszam + 1;

  return {
    ...state,
    leosztasSorszam,
    talon,
    kezek: kezPar(kezdo, kezdoKez, masik, masodikKez),
    asztal,
    gyujtott: { ember: [], gep: [] },
    tablak: [],
    soronLevo: kezdo,
    utolsoUto: kezdo,
    leosztasKezdo: kezdo,
    fazis: 'normal-akcio',
    leosztasPontozva: false,
    tablaUtan: null,
    kezekFelfedve: false,
    akcioSzamlalo: 0,
    esemenyek: [...state.esemenyek, { type: 'osztas', leosztas: leosztasSorszam, kezdo }],
  };
}

/** Az `Leosztás pontozva` → `Leosztás fut` átmenet: a következő leosztás indítása. */
export function kovetkezoLeosztas(state: GameState, random: RandomSource): GameState {
  if (state.gyoztes !== null) return state;
  if (state.fazis !== 'pontozva') return state;
  return oszdALeosztast(state, state.utolsoUto, random);
}

// ---------------------------------------------------------------------------
// Lekérdezések
// ---------------------------------------------------------------------------

export function szabalyosLepesek(state: GameState, jatekos: PlayerId): Move[] {
  if (state.fazis === 'pontozva' || state.fazis === 'jatszma-vege') return [];
  if (state.soronLevo !== jatekos) return [];
  return legalMoves(state.kezek[jatekos], state.asztal);
}

export function leosztasSzakasz(state: GameState): LeosztasSzakasz {
  if (state.fazis === 'pontozva' || state.fazis === 'jatszma-vege') return state.fazis;
  if (state.kezekFelfedve) return 'nyilt-utolso-kor';
  if (
    state.kezek[masikJatekos(state.soronLevo)].length === 0 &&
    state.kezek[state.soronLevo].length > 0
  )
    return 'varakozas';
  return state.fazis;
}

/** Minden lap pontosan egy helyen van — a motor legfontosabb invariánsa. */
export function osszesLapAllapotban(state: GameState): CardId[] {
  return [
    ...state.talon,
    ...state.kezek.ember,
    ...state.kezek.gep,
    ...state.asztal,
    ...state.gyujtott.ember,
    ...state.gyujtott.gep,
  ].map((c) => c.id);
}

export function lapInvariansHelyes(state: GameState): boolean {
  const ids = osszesLapAllapotban(state);
  return ids.length === 52 && new Set(ids).size === 52;
}

export function tablaSzam(state: GameState, jatekos: PlayerId): number {
  return state.tablak.filter((t) => t.jatekos === jatekos).length;
}

// ---------------------------------------------------------------------------
// Parancsvalidáció
// ---------------------------------------------------------------------------

function elutasit(
  state: GameState,
  reason: ReasonCode,
  reszletek?: Record<string, unknown>,
): CommandResult {
  return reszletek ? { ok: false, reason, state, reszletek } : { ok: false, reason, state };
}

function vanIsmetlodes(ids: readonly CardId[]): boolean {
  return new Set(ids).size !== ids.length;
}

/**
 * Parancs végrehajtása. Elutasításkor az állapot bitre változatlan marad, és a hívó
 * okkódot kap — BR "Az elutasított művelet nem változtat állapotot és indokolt".
 */
export function vegrehajt(state: GameState, jatekos: PlayerId, parancs: Command): CommandResult {
  if (state.fazis === 'jatszma-vege' || state.gyoztes !== null) {
    return elutasit(state, 'A_JATSZMA_LEZARULT');
  }

  if (parancs.type === 'bemondas') {
    if (!bemondhato(state, jatekos)) {
      const bontas = pontbontasAllapotbol(state);
      return elutasit(state, 'KORAI_BEMONDAS', {
        halmozott: state.jatszmaPontok[jatekos] + bontas[jatekos].biztos,
        bizonytalanTetelek: bontas[jatekos].tetelek
          .filter((t) => !t.biztos && t.pont === 0)
          .map((t) => t.cimke),
      });
    }
    const esemenyek: GameEvent[] = [
      { type: 'bemondas', jatekos },
      { type: 'jatszma-vege', gyoztes: jatekos },
    ];
    const uj: GameState = {
      ...state,
      fazis: 'jatszma-vege',
      gyoztes: jatekos,
      esemenyek: [...state.esemenyek, ...esemenyek],
    };
    return { ok: true, state: uj, esemenyek };
  }

  if (state.fazis === 'pontozva') return elutasit(state, 'A_LEOSZTAS_LEZARULT');
  if (state.soronLevo !== jatekos) return elutasit(state, 'NEM_A_JATEKOS_KOVETKEZIK');

  const kez = state.kezek[jatekos];

  if (parancs.type === 'lerakas') {
    const lap = kez.find((c) => c.id === parancs.kezlap);
    if (!lap) return elutasit(state, 'ISMERETLEN_KEZLAP', { lap: parancs.kezlap });
    if (lehetsegesUtesek(kez, state.asztal).length > 0) {
      return elutasit(state, 'UTES_KOTELEZO');
    }
    return alkalmazLerakas(state, jatekos, lap);
  }

  // Ütés
  const { kezlapok, asztaliLapok } = parancs;
  if (kezlapok.length === 0 || asztaliLapok.length === 0) {
    return elutasit(state, 'URES_KIVALASZTAS');
  }
  if (vanIsmetlodes(kezlapok) || vanIsmetlodes(asztaliLapok)) {
    return elutasit(state, 'ISMETELT_LAP_A_KIVALASZTASBAN');
  }
  if (kezlapok.length > KEZMERET) {
    return elutasit(state, 'TUL_SOK_KEZLAP', { darab: kezlapok.length });
  }
  const kivalasztottKez: Card[] = [];
  for (const id of kezlapok) {
    const lap = kez.find((c) => c.id === id);
    if (!lap) return elutasit(state, 'ISMERETLEN_KEZLAP', { lap: id });
    kivalasztottKez.push(lap);
  }
  const kivalasztottAsztal: Card[] = [];
  for (const id of asztaliLapok) {
    const lap = state.asztal.find((c) => c.id === id);
    if (!lap) return elutasit(state, 'ISMERETLEN_ASZTALI_LAP', { lap: id });
    kivalasztottAsztal.push(lap);
  }
  const kezOsszeg = sumValues(kivalasztottKez);
  const asztalOsszeg = sumValues(kivalasztottAsztal);
  if (kezOsszeg > 13) {
    return elutasit(state, 'KEZLAPOK_OSSZEGE_TOBB_MINT_13', { kezOsszeg, asztalOsszeg });
  }
  if (kezOsszeg !== asztalOsszeg) {
    return elutasit(state, 'OSSZEGEK_NEM_EGYEZNEK', { kezOsszeg, asztalOsszeg });
  }
  return alkalmazUtes(state, jatekos, kivalasztottKez, kivalasztottAsztal);
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

function nelkul(lapok: readonly Card[], eltavolitando: readonly Card[]): Card[] {
  const ids = new Set(eltavolitando.map((c) => c.id));
  return lapok.filter((c) => !ids.has(c.id));
}

function alkalmazUtes(
  state: GameState,
  jatekos: PlayerId,
  kezlapok: readonly Card[],
  asztaliLapok: readonly Card[],
): CommandResult {
  const ujAsztal = nelkul(state.asztal, asztaliLapok);
  const tablaLett = ujAsztal.length === 0;
  const akcioSzamlalo = state.akcioSzamlalo + 1;

  let kozbenso: GameState = {
    ...state,
    kezek: { ...state.kezek, [jatekos]: nelkul(state.kezek[jatekos], kezlapok) },
    asztal: ujAsztal,
    gyujtott: {
      ...state.gyujtott,
      [jatekos]: [...state.gyujtott[jatekos], ...kezlapok, ...asztaliLapok],
    },
    utolsoUto: jatekos,
    akcioSzamlalo,
  };
  if (tablaLett) {
    kozbenso = {
      ...kozbenso,
      tablak: [...kozbenso.tablak, { jatekos, akcioSorszam: akcioSzamlalo }],
    };
  }

  const esemeny: GameEvent = {
    type: 'utes',
    jatekos,
    kezlapok: kezlapok.map((c) => c.id),
    asztaliLapok: asztaliLapok.map((c) => c.id),
    tabla: tablaLett,
  };
  return zarjLe(kozbenso, jatekos, 'utes', tablaLett, [esemeny]);
}

function alkalmazLerakas(state: GameState, jatekos: PlayerId, lap: Card): CommandResult {
  const kozbenso: GameState = {
    ...state,
    kezek: { ...state.kezek, [jatekos]: nelkul(state.kezek[jatekos], [lap]) },
    asztal: [...state.asztal, lap],
    akcioSzamlalo: state.akcioSzamlalo + 1,
  };
  const esemeny: GameEvent = { type: 'lerakas', jatekos, kezlap: lap.id };
  return zarjLe(kozbenso, jatekos, 'lerakas', false, [esemeny]);
}

/** A körsorrend és a leosztás életciklusának levezetése az akció után. */
function zarjLe(
  state: GameState,
  jatekos: PlayerId,
  akcio: 'utes' | 'lerakas',
  tablaLett: boolean,
  esemenyek: GameEvent[],
): CommandResult {
  const masik = masikJatekos(jatekos);
  let kov: GameState;

  if (tablaLett) {
    // Az ellenfél közvetlen akciót kap — BR "A tábla utáni körsorrend".
    kov = {
      ...state,
      fazis: 'tabla-utani-akcio',
      tablaUtan: { tablaKeszito: jatekos, valaszolo: masik, felhasznaltAkciok: 0 },
      soronLevo: masik,
    };
  } else if (
    state.tablaUtan !== null &&
    state.tablaUtan.valaszolo === jatekos &&
    state.tablaUtan.felhasznaltAkciok === 0 &&
    akcio === 'lerakas' &&
    state.kezek[jatekos].length > 0
  ) {
    // Az első közvetlen akció csak lerakás volt, és maradt kézlapja: még egy akciót kap.
    kov = {
      ...state,
      fazis: 'tabla-utani-akcio',
      tablaUtan: { ...state.tablaUtan, felhasznaltAkciok: 1 },
      soronLevo: jatekos,
    };
  } else {
    kov = { ...state, fazis: 'normal-akcio', tablaUtan: null, soronLevo: masik };
  }

  const eredmeny = rendezdAKort(kov, esemenyek);
  return {
    ok: true,
    state: { ...eredmeny.state, esemenyek: [...state.esemenyek, ...eredmeny.esemenyek] },
    esemenyek: eredmeny.esemenyek,
  };
}

/** Várakozás, újraosztás, nyílt utolsó kör és a leosztás lezárása. */
function rendezdAKort(
  state: GameState,
  esemenyek: GameEvent[],
): { state: GameState; esemenyek: GameEvent[] } {
  let aktual = state;
  const kimenet = [...esemenyek];

  for (let orseg = 0; orseg < 8; orseg++) {
    if (aktual.kezek[aktual.soronLevo].length > 0) {
      return { state: aktual, esemenyek: kimenet };
    }
    const masik = masikJatekos(aktual.soronLevo);
    if (aktual.kezek[masik].length > 0) {
      // BR "Újraosztás csak mindkét kéz kiürülése után": az üres kéz tulajdonosa vár.
      aktual = { ...aktual, soronLevo: masik, fazis: 'normal-akcio', tablaUtan: null };
      continue;
    }
    if (aktual.talon.length > 0) {
      aktual = ujraoszt(aktual, kimenet);
      continue;
    }
    return { state: leosztasLezarasa(aktual, kimenet), esemenyek: kimenet };
  }
  return { state: aktual, esemenyek: kimenet };
}

function ujraoszt(state: GameState, esemenyek: GameEvent[]): GameState {
  const kezdo = state.utolsoUto;
  const masik = masikJatekos(kezdo);
  const talon = state.talon.slice();
  const elso = talon.splice(0, Math.min(KEZMERET, talon.length));
  const masodik = talon.splice(0, Math.min(KEZMERET, talon.length));
  esemenyek.push({ type: 'ujraosztas', kezdo });

  let uj: GameState = {
    ...state,
    talon,
    kezek: kezPar(kezdo, elso, masik, masodik),
    soronLevo: kezdo,
    fazis: 'normal-akcio',
    tablaUtan: null,
  };
  if (talon.length === 0 && !uj.kezekFelfedve) {
    // BR "Az utolsó kör nyílt lapokkal megy".
    uj = { ...uj, kezekFelfedve: true };
    esemenyek.push({ type: 'kezek-felfedve' });
  }
  return uj;
}

function leosztasLezarasa(state: GameState, esemenyek: GameEvent[]): GameState {
  let aktual = state;
  if (aktual.asztal.length > 0) {
    // BR "A maradék az utolsó ütőé, tábla nélkül".
    const maradek = aktual.asztal;
    esemenyek.push({
      type: 'maradek-elvitele',
      jatekos: aktual.utolsoUto,
      lapok: maradek.map((c) => c.id),
    });
    aktual = {
      ...aktual,
      asztal: [],
      gyujtott: {
        ...aktual.gyujtott,
        [aktual.utolsoUto]: [...aktual.gyujtott[aktual.utolsoUto], ...maradek],
      },
    };
  }

  const bontas = pontbontasAllapotbol({ ...aktual, fazis: 'pontozva' }, true);
  const jatszmaPontok: Record<PlayerId, number> = {
    ember: aktual.jatszmaPontok.ember + bontas.ember.osszesen,
    gep: aktual.jatszmaPontok.gep + bontas.gep.osszesen,
  };
  esemenyek.push({ type: 'leosztas-pontozva', leosztas: aktual.leosztasSorszam });

  return { ...aktual, fazis: 'pontozva', leosztasPontozva: true, jatszmaPontok, tablaUtan: null };
}

// ---------------------------------------------------------------------------
// Kényelmi függvények
// ---------------------------------------------------------------------------

/** Egy lépés parancsra fordítása. */
export function lepesParancsa(move: Move): Command {
  return move.kind === 'utes'
    ? { type: 'utes', kezlapok: move.kezlapok, asztaliLapok: move.asztaliLapok }
    : { type: 'lerakas', kezlap: move.kezlap };
}

/** Egy lépés végrehajtása (a bot és a tesztek használják). */
export function lepj(state: GameState, jatekos: PlayerId, move: Move): CommandResult {
  return vegrehajt(state, jatekos, lepesParancsa(move));
}

export function lapok(ids: readonly CardId[]): Card[] {
  return ids.map(cardById);
}
