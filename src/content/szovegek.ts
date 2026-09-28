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
    cim: "It's not your turn",
    reszletek: () => 'Wait for the computer to finish its move.',
  },
  A_JATSZMA_LEZARULT: {
    cim: 'The game is already over',
    reszletek: () => 'Start a new game to keep playing.',
  },
  A_LEOSZTAS_LEZARULT: {
    cim: 'The round is over',
    reszletek: () => 'Check the score breakdown, then start the next round.',
  },
  URES_KIVALASZTAS: {
    cim: 'No card selected',
    reszletek: () =>
      'To capture, select at least one card from your hand and at least one card from the table.',
  },
  TUL_SOK_KEZLAP: {
    cim: 'You can play at most three cards from your hand at once',
    reszletek: (adat) => `You selected ${szam(adat?.darab)} cards.`,
  },
  ISMERETLEN_KEZLAP: {
    cim: 'This card is not in your hand',
    reszletek: () => 'You can only play cards from your own hand.',
  },
  ISMERETLEN_ASZTALI_LAP: {
    cim: 'This card is not on the table',
    reszletek: () => 'You can only take cards that are on the table.',
  },
  ISMETELT_LAP_A_KIVALASZTASBAN: {
    cim: 'The same card is selected twice',
    reszletek: () => 'Each card can be selected only once.',
  },
  KEZLAPOK_OSSZEGE_TOBB_MINT_13: {
    cim: 'The cards you play from your hand can add up to 13 at most',
    reszletek: (adat) =>
      `Your selected hand cards add up to ${szam(adat?.kezOsszeg)}. The limit of 13 always applies, even if the table cards add up to the same.`,
  },
  OSSZEGEK_NEM_EGYEZNEK: {
    cim: 'The two sums must match',
    reszletek: (adat) =>
      `Your hand cards add up to ${szam(adat?.kezOsszeg)}, the selected table cards to ${szam(adat?.asztalOsszeg)}. To capture, the two must be exactly equal.`,
  },
  UTES_KOTELEZO: {
    cim: 'You must capture',
    reszletek: () =>
      'You have a legal capture, so you cannot lay down a card. Turn on help to see the legal combinations.',
  },
  A_LECKE_MAS_LEPEST_KER: {
    cim: "This move is legal, but it's not what we're practicing now",
    reszletek: () =>
      'This lesson teaches one specific move. Read the instruction again and try that move.',
  },
  KORAI_BEMONDAS: {
    cim: "You don't have 11 secured points yet",
    reszletek: (adat) => {
      const halmozott = szam(adat?.halmozott);
      const bizonytalan = Array.isArray(adat?.bizonytalanTetelek)
        ? (adat?.bizonytalanTetelek as string[])
        : [];
      const vege = bizonytalan.length ? ` Not decided yet: ${bizonytalan.join(', ')}.` : '';
      return `You have ${halmozott} of 11 secured points.${vege} Calling out early has no penalty. The game goes on.`;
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
  ember: 'You',
  gep: 'Computer',
};

export const SZAKASZ_SZOVEG: Record<string, string> = {
  'normal-akcio': 'Normal round',
  'tabla-utani-akcio': 'Round after a sweep',
  varakozas: 'Waiting for the other hand to empty',
  'nyilt-utolso-kor': 'Open last round',
  pontozva: 'Round scored',
  'jatszma-vege': 'Game over',
};
