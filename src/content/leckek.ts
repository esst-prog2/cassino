/**
 * Vezetett leckék — IF "Lecke-forgatókönyv formátum", E "Lecke".
 *
 * A forgatókönyv deklaratív és verziózott: rögzített kezdő játékállapot, tanítási cél,
 * elfogadott lépések és magyarázó szövegek. A tutorial nem tart fenn párhuzamos
 * szabálykészletet: az elfogadott lépéseket a szabálymotor validálja.
 *
 * A leckék száma és sorrendje egyik forrásban sincs rögzítve (planning-report, 14. nyitott
 * kérdés); lineáris feloldást választottam a `guided-learning` követelmény
 * fogalmi sorrendjében. Lásd DECISIONS.md.
 */

import type { AllapotLeiras, CardId } from '../domain';

export const LECKE_FORMATUM_VERZIO = 1 as const;

export type LeckeCel =
  | 'kartyaertekek'
  | 'egylapos-utes'
  | 'tobblapos-utes'
  | 'kotelezo-utes'
  | 'tabla'
  | 'ujraosztas'
  | 'pontozas'
  | 'bemondas';

export type LeckeAkcio =
  | {
      readonly kind: 'utes';
      readonly kezlapok: readonly CardId[];
      readonly asztaliLapok: readonly CardId[];
    }
  | { readonly kind: 'lerakas'; readonly kezlap: CardId }
  | { readonly kind: 'bemondas' };

export interface LeckeHelyzet {
  readonly id: string;
  readonly utasitas: string;
  readonly allapot: AllapotLeiras;
  readonly elfogadottLepesek: readonly LeckeAkcio[];
  readonly magyarazat: string;
  readonly tipp: string;
}

export interface Lecke {
  readonly id: string;
  readonly verzio: typeof LECKE_FORMATUM_VERZIO;
  readonly sorrend: number;
  readonly cim: string;
  readonly cel: LeckeCel;
  readonly bevezeto: string;
  readonly helyzetek: readonly LeckeHelyzet[];
}

export const LECKEK: readonly Lecke[] = [
  {
    id: 'lapertekek',
    verzio: 1,
    sorrend: 1,
    cim: 'Card values',
    cel: 'kartyaertekek',
    bevezeto:
      'In Casino every card has a number value: ace 1, number cards their face value, jack 11, queen 12, king 13. To capture, the hand cards you play must add up to exactly the same sum as the table cards you take.',
    helyzetek: [
      {
        id: 'bubi',
        utasitas: 'Capture the 5 and the 6 with the jack.',
        allapot: {
          kezek: { ember: ['K11'], gep: ['T13'] },
          asztal: ['P5', 'T6', 'R13'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K11'], asztaliLapok: ['P5', 'T6'] }],
        magyarazat:
          'The jack is worth 11, and 5 + 6 = 11. The sums match, so the capture is legal.',
        tipp: 'Face cards count too: jack 11, queen 12, king 13.',
      },
      {
        id: 'kiraly',
        utasitas: 'Capture the 8 and the 5 with the king.',
        allapot: {
          kezek: { ember: ['T13'], gep: ['K11'] },
          asztal: ['R8', 'K5', 'P2'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['T13'], asztaliLapok: ['R8', 'K5'] }],
        magyarazat: 'The king is worth 13: 8 + 5 = 13. That is the highest sum allowed.',
        tipp: '13 is the limit. No exceptions.',
      },
    ],
  },
  {
    id: 'egylapos-utes',
    verzio: 1,
    sorrend: 2,
    cim: 'Capturing with one card',
    cel: 'egylapos-utes',
    bevezeto:
      'The simplest capture: use one hand card to take a table card of the same value. Both cards go to your captured cards.',
    helyzetek: [
      {
        id: 'kilences',
        utasitas: 'Capture the nine of diamonds with the nine of hearts.',
        allapot: {
          kezek: { ember: ['K9'], gep: ['T13'] },
          asztal: ['R9', 'T4', 'P3'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] }],
        magyarazat: 'Both cards are worth 9, so the capture is legal. The suit does not matter.',
        tipp: 'To capture, value counts, not suit.',
      },
    ],
  },
  {
    id: 'tobblapos-utes',
    verzio: 1,
    sorrend: 3,
    cim: 'Capturing with several cards',
    cel: 'tobblapos-utes',
    bevezeto:
      'You can play up to three hand cards at once. Their sum must be 13 or less and exactly match the table cards you pick. One move always takes exactly one set of table cards.',
    helyzetek: [
      {
        id: 'harom-meg-ot',
        utasitas: 'Capture the 8 with the 3 and the 5.',
        allapot: {
          kezek: { ember: ['P3', 'K5', 'T7'], gep: ['T13'] },
          asztal: ['R8', 'K4', 'P12'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['P3', 'K5'], asztaliLapok: ['R8'] }],
        magyarazat:
          '3 + 5 = 8, so you can capture the 8. You cannot take a second, separate set of table cards in the same move.',
        tipp: 'One move = one set of table cards.',
      },
    ],
  },
  {
    id: 'kotelezo-utes',
    verzio: 1,
    sorrend: 4,
    cim: 'You must capture',
    cel: 'kotelezo-utes',
    bevezeto:
      'If you have a legal capture, you must capture. You can lay down a card only when no capture is possible.',
    helyzetek: [
      {
        id: 'nem-rakhatsz-le',
        utasitas: 'You have a capture, so you must take it: capture the 9.',
        allapot: {
          kezek: { ember: ['P9', 'K2'], gep: ['T13'] },
          asztal: ['R9', 'T7'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['P9'], asztaliLapok: ['R9'] }],
        magyarazat:
          'Laying down the two would not be legal, because your 9 can make a legal capture.',
        tipp: "Try laying down a card too: the app explains why you can't.",
      },
    ],
  },
  {
    id: 'tabla',
    verzio: 1,
    sorrend: 5,
    cim: 'The sweep',
    cel: 'tabla',
    bevezeto:
      'If the table is empty after your capture, that is a sweep: it is worth one point. After a sweep, your opponent faces an empty table. If they can only lay down a card, they get one more move right away.',
    helyzetek: [
      {
        id: 'ures-asztal',
        utasitas: 'Clear the table: capture the last card.',
        allapot: {
          kezek: { ember: ['K9', 'P2'], gep: ['T13', 'R6'] },
          asztal: ['R9'],
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] }],
        magyarazat:
          'The table is empty, so you made a sweep: one point. Taking the leftover cards at the end of a round is never a sweep.',
        tipp: 'Only a capture can make a sweep. Laying down a card never does.',
      },
    ],
  },
  {
    id: 'ujraosztas',
    verzio: 1,
    sorrend: 6,
    cim: 'New deal and waiting',
    cel: 'ujraosztas',
    bevezeto:
      'New cards are dealt only when BOTH hands are empty. If only yours is empty, you wait for your opponent. The player who made the last capture always starts the next deal.',
    helyzetek: [
      {
        id: 'utolso-lap',
        utasitas: 'You have no capture: lay down your last card.',
        allapot: {
          kezek: { ember: ['P3'], gep: [] },
          asztal: ['R13'],
          talon: ['P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
          soronLevo: 'ember',
          utolsoUto: 'gep',
        },
        elfogadottLepesek: [{ kind: 'lerakas', kezlap: 'P3' }],
        magyarazat:
          'Both hands are empty, so each player gets three new cards. The player who made the last capture starts.',
        tipp: 'The 3 is not worth 13, so there is no legal capture here.',
      },
    ],
  },
  {
    id: 'pontozas',
    verzio: 1,
    sorrend: 7,
    cim: 'Scoring a round',
    cel: 'pontozas',
    bevezeto:
      'At the end of a round, the cards left on the table go to the last player who captured. This does not count as a sweep. Then comes scoring: most cards 3, most spades 1, ten of diamonds two points, two of spades one point, each ace one point, each sweep one point.',
    helyzetek: [
      {
        id: 'maradek',
        utasitas: 'Play your last card and look at the score breakdown.',
        allapot: {
          kezek: { ember: ['P3'], gep: [] },
          asztal: ['K13', 'T12'],
          talon: 'ures',
          gyujtott: {
            ember: ['P1', 'K1', 'R10', 'P2', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            gep: ['R1', 'T1', 'K2', 'K3'],
          },
          soronLevo: 'ember',
          utolsoUto: 'ember',
          kezekFelfedve: true,
        },
        elfogadottLepesek: [{ kind: 'lerakas', kezlap: 'P3' }],
        magyarazat:
          'The leftover cards went to the last player who captured, with no sweep point. Then the app counted the points item by item.',
        tipp: 'You cannot capture the 13 and the 12 with the 3.',
      },
    ],
  },
  {
    id: 'bemondas',
    verzio: 1,
    sorrend: 8,
    cim: 'Calling out "I\'m out"',
    cel: 'bemondas',
    bevezeto:
      'The game ends when someone reaches 11 SECURED points and calls out. Secured points cannot be lost for the rest of the round: aces, the ten of diamonds, the two of spades and sweeps. Points for most cards and most spades are only decided at the end of the round.',
    helyzetek: [
      {
        id: 'kint-vagyok',
        utasitas: 'You have 11 secured points: call out to win.',
        allapot: {
          kezek: { ember: ['K5'], gep: ['T5'] },
          asztal: ['K7'],
          gyujtott: { ember: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'], gep: [] },
          tablak: { ember: 4 },
          soronLevo: 'ember',
        },
        elfogadottLepesek: [{ kind: 'bemondas' }],
        magyarazat:
          'Four aces (4) + ten of diamonds (2) + two of spades (1) + four sweeps (4) = 11 secured points. Calling out ends the game.',
        tipp: 'There is no penalty for calling out too early. The app just explains what is missing.',
      },
    ],
  },
];

export function leckeById(id: string): Lecke | undefined {
  return LECKEK.find((l) => l.id === id);
}

/** Lineáris tanulási út: az előző lecke teljesítése oldja fel a következőt. */
export function kovetkezoLecke(id: string): Lecke | undefined {
  const aktualis = leckeById(id);
  if (!aktualis) return undefined;
  return LECKEK.find((l) => l.sorrend === aktualis.sorrend + 1);
}
