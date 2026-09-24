/**
 * Magyar szövegek a tartalmi rétegben — a motor módosítása nélkül javíthatók vagy fordíthatók.
 *
 * Fedett specifikáció:
 * - BR "Az elutasított művelet nem változtat állapotot és indokolt": minden elutasításhoz
 *   rövid, a konkrét állapotra vonatkozó magyarázat tartozik.
 * - `guided-learning` · "Hibák tanító visszajelzése".
 */

import type { ReasonCode } from '../domain';
import { REASON_CODE_LISTA } from '../domain';

export interface ElutasitasSzoveg {
  readonly cim: string;
  readonly reszletek: (adat?: Readonly<Record<string, unknown>>) => string;
}

const szam = (ertek: unknown): string => (typeof ertek === 'number' ? String(ertek) : '?');

export const ELUTASITAS_SZOVEGEK: Record<ReasonCode, ElutasitasSzoveg> = {
  NEM_A_JATEKOS_KOVETKEZIK: {
    cim: 'Most nem te következel',
    reszletek: () => 'Várd meg, amíg az ellenfél befejezi a lépését.',
  },
  A_JATSZMA_LEZARULT: {
    cim: 'A játszma már lezárult',
    reszletek: () => 'Indíts új játszmát a folytatáshoz.',
  },
  A_LEOSZTAS_LEZARULT: {
    cim: 'A leosztás lezárult',
    reszletek: () => 'Nézd meg a pontbontást, majd indítsd a következő leosztást.',
  },
  URES_KIVALASZTAS: {
    cim: 'Nincs kiválasztott lap',
    reszletek: () => 'Ütéshez legalább egy kézlapot és legalább egy asztali lapot ki kell jelölni.',
  },
  TUL_SOK_KEZLAP: {
    cim: 'Legfeljebb három kézlap játszható ki együtt',
    reszletek: (adat) => `Most ${szam(adat?.darab)} lapot jelöltél ki.`,
  },
  ISMERETLEN_KEZLAP: {
    cim: 'Ez a lap nincs a kezedben',
    reszletek: () => 'Csak a saját kézlapjaidat játszhatod ki.',
  },
  ISMERETLEN_ASZTALI_LAP: {
    cim: 'Ez a lap nincs az asztalon',
    reszletek: () => 'Csak az asztalon fekvő lapokat lehet elvinni.',
  },
  ISMETELT_LAP_A_KIVALASZTASBAN: {
    cim: 'Ugyanaz a lap kétszer szerepel',
    reszletek: () => 'Minden lapot csak egyszer lehet kijelölni.',
  },
  KEZLAPOK_OSSZEGE_TOBB_MINT_13: {
    cim: 'A kijátszott kézlapok összege legfeljebb 13 lehet',
    reszletek: (adat) =>
      `A kijelölt kézlapok összege ${szam(adat?.kezOsszeg)}. A 13-as korlát kivétel nélkül érvényes, akkor is, ha az asztali lapok összege ugyanannyi.`,
  },
  OSSZEGEK_NEM_EGYEZNEK: {
    cim: 'A két összegnek egyeznie kell',
    reszletek: (adat) =>
      `A kézlapjaid összege ${szam(adat?.kezOsszeg)}, a kijelölt asztali lapoké ${szam(adat?.asztalOsszeg)}. Ütéshez a kettőnek pontosan egyeznie kell.`,
  },
  UTES_KOTELEZO: {
    cim: 'Ütés kötelező',
    reszletek: () =>
      'Van szabályos ütésed, ezért nem rakhatsz le lapot. Kérj segítséget a szabályos kombinációk megtekintéséhez.',
  },
  A_LECKE_MAS_LEPEST_KER: {
    cim: 'Ez szabályos lépés, de most nem ezt gyakoroljuk',
    reszletek: () =>
      'A lecke egy konkrét lépést tanít. Nézd meg újra az utasítást, és próbáld azt a lépést.',
  },
  KORAI_BEMONDAS: {
    cim: 'Még nincs meg a 11 biztos pont',
    reszletek: (adat) => {
      const halmozott = szam(adat?.halmozott);
      const bizonytalan = Array.isArray(adat?.bizonytalanTetelek)
        ? (adat?.bizonytalanTetelek as string[])
        : [];
      const vege = bizonytalan.length
        ? ` Még nem tekinthető megszerzettnek: ${bizonytalan.join(', ')}.`
        : '';
      return `Jelenleg ${halmozott} biztos pontod van a 11-ből.${vege} A bemondás nem jár következménnyel, a játszma folytatódik.`;
    },
  },
};

export function elutasitasCime(reason: ReasonCode): string {
  return ELUTASITAS_SZOVEGEK[reason].cim;
}

export function elutasitasSzovege(
  reason: ReasonCode,
  adat?: Readonly<Record<string, unknown>>,
): string {
  const szoveg = ELUTASITAS_SZOVEGEK[reason];
  return `${szoveg.cim}. ${szoveg.reszletek(adat)}`;
}

/** Tesztekhez: minden okkódhoz van magyar szöveg. */
export const LEFEDETT_OKKODOK: readonly ReasonCode[] = REASON_CODE_LISTA;

export const JATEKOS_NEV: Record<'ember' | 'gep', string> = {
  ember: 'Te',
  gep: 'Gép',
};

export const SZAKASZ_SZOVEG: Record<string, string> = {
  'normal-akcio': 'Normál kör',
  'tabla-utani-akcio': 'Tábla utáni kör',
  varakozas: 'Várakozás a másik kéz kiürülésére',
  'nyilt-utolso-kor': 'Nyílt utolsó kör',
  pontozva: 'A leosztás pontozva',
  'jatszma-vege': 'A játszma véget ért',
};
