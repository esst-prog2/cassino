/**
 * Verziózott helyi adattár — IF "Verziózott helyi adattár", E "Helyi mentés",
 * SM "A helyi mentés állapotai".
 *
 * Négy különálló, verziózott JSON-rekord a böngésző helyi tárában: aktív játszma,
 * beállítások, tanulási előrehaladás, statisztika. Az adat nem hagyja el a készüléket.
 * Ismeretlen vagy sérült verziónál részleges állapot NEM kerül alkalmazásra.
 */

export const REKORD_TIPUSOK = ['jatszma', 'beallitasok', 'tanulas', 'statisztika'] as const;
export type RekordTipus = (typeof REKORD_TIPUSOK)[number];

export const KULCS_ELOTAG = 'kaszino';

export function kulcs(tipus: RekordTipus): string {
  return `${KULCS_ELOTAG}.${tipus}`;
}

export interface Rekord<T> {
  readonly verzio: number;
  readonly adat: T;
}

export type OlvasasEredmeny<T> =
  | { readonly status: 'nincs' }
  | { readonly status: 'ok'; readonly adat: T }
  | { readonly status: 'nem-kompatibilis'; readonly ok: string }
  | { readonly status: 'nem-elerheto'; readonly ok: string };

export type IrasEredmeny =
  { readonly status: 'ok' } | { readonly status: 'nem-elerheto'; readonly ok: string };

export interface HelyiTar {
  getItem(kulcs: string): string | null;
  setItem(kulcs: string, ertek: string): void;
  removeItem(kulcs: string): void;
}

/** A böngésző helyi tára, ha elérhető. Privát módban a hozzáférés dobhat. */
export function bongeszoTar(): HelyiTar | null {
  try {
    const tar = globalThis.localStorage;
    if (!tar) return null;
    const proba = `${KULCS_ELOTAG}.proba`;
    tar.setItem(proba, '1');
    tar.removeItem(proba);
    return tar;
  } catch {
    return null;
  }
}

/** Memóriabeli tartalék, ha a helyi tár nem elérhető (privát mód, kvótahiba). */
export function memoriaTar(): HelyiTar {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
    removeItem: (k) => void map.delete(k),
  };
}

export interface TaroloOpciok<T> {
  readonly tipus: RekordTipus;
  readonly aktualisVerzio: number;
  /** Sémaellenőrzés: érvényes adatot ad vissza, vagy `null`-t. */
  readonly ellenorzo: (adat: unknown) => T | null;
  /** Írás előtti átalakítás, ha a tárolt alak eltér a futásidejűtől. */
  readonly szerializalo?: (adat: T) => unknown;
}

export interface VerziozottTarolo<T> {
  readonly elerheto: boolean;
  olvas(): OlvasasEredmeny<T>;
  ir(adat: T): IrasEredmeny;
  torol(): void;
}

export function verziozottTarolo<T>(
  tar: HelyiTar | null,
  opciok: TaroloOpciok<T>,
): VerziozottTarolo<T> {
  const olvas = (): OlvasasEredmeny<T> => {
    if (!tar) {
      return { status: 'nem-elerheto', ok: "The browser's local storage is not available." };
    }
    let nyers: string | null;
    try {
      nyers = tar.getItem(kulcs(opciok.tipus));
    } catch (hiba) {
      return { status: 'nem-elerheto', ok: String(hiba) };
    }
    if (nyers === null) return { status: 'nincs' };

    let rekord: unknown;
    try {
      rekord = JSON.parse(nyers);
    } catch {
      return { status: 'nem-kompatibilis', ok: 'The saved data is damaged.' };
    }
    if (typeof rekord !== 'object' || rekord === null) {
      return { status: 'nem-kompatibilis', ok: 'The saved data has an unknown format.' };
    }
    const { verzio, adat } = rekord as Rekord<unknown>;
    if (verzio !== opciok.aktualisVerzio) {
      return {
        status: 'nem-kompatibilis',
        ok: `The saved data (version ${String(verzio)}) cannot be loaded safely.`,
      };
    }
    const ellenorzott = opciok.ellenorzo(adat);
    if (ellenorzott === null) {
      return {
        status: 'nem-kompatibilis',
        ok: 'The saved data does not match the expected format.',
      };
    }
    return { status: 'ok', adat: ellenorzott };
  };

  const ir = (adat: T): IrasEredmeny => {
    if (!tar) return { status: 'nem-elerheto', ok: 'Local storage is not available.' };
    try {
      const tarolando = opciok.szerializalo ? opciok.szerializalo(adat) : adat;
      const rekord: Rekord<unknown> = { verzio: opciok.aktualisVerzio, adat: tarolando };
      tar.setItem(kulcs(opciok.tipus), JSON.stringify(rekord));
      return { status: 'ok' };
    } catch (hiba) {
      return { status: 'nem-elerheto', ok: String(hiba) };
    }
  };

  const torol = (): void => {
    try {
      tar?.removeItem(kulcs(opciok.tipus));
    } catch {
      // A törlés hibája nem teheti használhatatlanná az alkalmazást.
    }
  };

  return { elerheto: tar !== null, olvas, ir, torol };
}

/** Minden helyi adat törlése egyetlen megerősített művelettel. */
export function torolMindenHelyiAdatot(tar: HelyiTar | null): void {
  if (!tar) return;
  for (const tipus of REKORD_TIPUSOK) {
    try {
      tar.removeItem(kulcs(tipus));
    } catch {
      // folytatjuk a többi rekorddal
    }
  }
}
