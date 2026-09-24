import type { Card, CardId } from './cards';
import type { ProfileId } from './profiles';

export type PlayerId = 'ember' | 'gep';

export function masikJatekos(p: PlayerId): PlayerId {
  return p === 'ember' ? 'gep' : 'ember';
}

/** A leosztás körmenetének szakaszai — SM "A leosztás körmenete". */
export type DealPhase = 'normal-akcio' | 'tabla-utani-akcio' | 'pontozva' | 'jatszma-vege';

/** Az SM "A leosztás körmenete" szerinti, megjeleníthető szakasznév. */
export type LeosztasSzakasz =
  | 'normal-akcio'
  | 'tabla-utani-akcio'
  | 'varakozas'
  | 'nyilt-utolso-kor'
  | 'pontozva'
  | 'jatszma-vege';

/** Egy szabályos lépés: ütés vagy — ütés hiányában — egylapos lerakás. */
export type Move =
  | {
      readonly kind: 'utes';
      readonly kezlapok: readonly CardId[];
      readonly asztaliLapok: readonly CardId[];
    }
  | { readonly kind: 'lerakas'; readonly kezlap: CardId };

/** A felületről érkező szándék. */
export type Command =
  | {
      readonly type: 'utes';
      readonly kezlapok: readonly CardId[];
      readonly asztaliLapok: readonly CardId[];
    }
  | { readonly type: 'lerakas'; readonly kezlap: CardId }
  | { readonly type: 'bemondas' };

/** Elutasítási okkódok; a tartalmi réteg fordítja magyar magyarázattá. */
export const REASON_CODE_LISTA = [
  'NEM_A_JATEKOS_KOVETKEZIK',
  'A_JATSZMA_LEZARULT',
  'A_LEOSZTAS_LEZARULT',
  'URES_KIVALASZTAS',
  'TUL_SOK_KEZLAP',
  'ISMERETLEN_KEZLAP',
  'ISMERETLEN_ASZTALI_LAP',
  'ISMETELT_LAP_A_KIVALASZTASBAN',
  'KEZLAPOK_OSSZEGE_TOBB_MINT_13',
  'OSSZEGEK_NEM_EGYEZNEK',
  'UTES_KOTELEZO',
  'KORAI_BEMONDAS',
  'A_LECKE_MAS_LEPEST_KER',
] as const;

export type ReasonCode = (typeof REASON_CODE_LISTA)[number];

/** Domain esemény — a reducer ezt állítja elő, mielőtt az új állapotot létrehozná. */
export type GameEvent =
  | { readonly type: 'jatszma-indult'; readonly kezdo: PlayerId; readonly profil: ProfileId }
  | { readonly type: 'osztas'; readonly leosztas: number; readonly kezdo: PlayerId }
  | { readonly type: 'ujraosztas'; readonly kezdo: PlayerId }
  | {
      readonly type: 'utes';
      readonly jatekos: PlayerId;
      readonly kezlapok: readonly CardId[];
      readonly asztaliLapok: readonly CardId[];
      readonly tabla: boolean;
    }
  | { readonly type: 'lerakas'; readonly jatekos: PlayerId; readonly kezlap: CardId }
  | { readonly type: 'kezek-felfedve' }
  | {
      readonly type: 'maradek-elvitele';
      readonly jatekos: PlayerId;
      readonly lapok: readonly CardId[];
    }
  | { readonly type: 'leosztas-pontozva'; readonly leosztas: number }
  | { readonly type: 'bemondas'; readonly jatekos: PlayerId }
  | { readonly type: 'jatszma-vege'; readonly gyoztes: PlayerId };

export interface TablaJegyzek {
  readonly jatekos: PlayerId;
  /** Hányadik akció volt a leosztásban — a tábla sorrendje az eseménysorban. */
  readonly akcioSorszam: number;
}

/** A tábla utáni közvetlen akciók nyilvántartása. */
export interface TablaUtaniAllapot {
  /** Aki a táblát csinálta. */
  readonly tablaKeszito: PlayerId;
  /** Aki a közvetlen akciókat kapja. */
  readonly valaszolo: PlayerId;
  /** Hány közvetlen akciót használt már el (0 vagy 1). */
  readonly felhasznaltAkciok: number;
}

export interface GameState {
  readonly version: 1;
  readonly profil: ProfileId;
  /** Halmozott játszmapontok leosztásokon át. */
  readonly jatszmaPontok: Readonly<Record<PlayerId, number>>;
  readonly leosztasSorszam: number;
  readonly talon: readonly Card[];
  readonly kezek: Readonly<Record<PlayerId, readonly Card[]>>;
  readonly asztal: readonly Card[];
  readonly gyujtott: Readonly<Record<PlayerId, readonly Card[]>>;
  readonly tablak: readonly TablaJegyzek[];
  readonly soronLevo: PlayerId;
  /** Az aktuális leosztásban utoljára ütő fél; a leosztás kezdőjével inicializált. */
  readonly utolsoUto: PlayerId;
  readonly leosztasKezdo: PlayerId;
  readonly fazis: DealPhase;
  /** A folyó leosztás pontjai már beépültek a játszmapontokba. */
  readonly leosztasPontozva: boolean;
  readonly tablaUtan: TablaUtaniAllapot | null;
  readonly kezekFelfedve: boolean;
  readonly akcioSzamlalo: number;
  readonly gyoztes: PlayerId | null;
  readonly esemenyek: readonly GameEvent[];
}

export type CommandResult =
  | { readonly ok: true; readonly state: GameState; readonly esemenyek: readonly GameEvent[] }
  | {
      readonly ok: false;
      readonly reason: ReasonCode;
      readonly state: GameState;
      readonly reszletek?: Readonly<Record<string, unknown>>;
    };
