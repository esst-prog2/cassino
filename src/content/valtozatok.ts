/**
 * Szabályváltozat-ismertetők — E "Szabályváltozat-ismertető",
 * BR "A játszható profilok és a csak ismertetők elkülönítése",
 * BR "A szabályismertetők forrásainak feltüntetése".
 *
 * A nemzetközi változatok ebben a kiadásban CSAK ismertetők: belőlük nem indul
 * magyar szabályokkal félrecímkézett játszma.
 */

export interface Forras {
  readonly cim: string;
  readonly hely: string;
}

export interface OsszehasonlitasiMezok {
  readonly jatekosszam: string;
  readonly osztas: string;
  readonly lapertekek: string;
  readonly utes: string;
  readonly epites: string;
  readonly tabla: string;
  readonly pontozas: string;
  readonly gyozelmiFeltetel: string;
}

export type Jatszhatosag = 'jatszhato' | 'csak-ismerteto';

export interface Valtozat {
  readonly id: string;
  readonly nev: string;
  readonly jatszhatosag: Jatszhatosag;
  readonly osszefoglalo: string;
  readonly mezok: OsszehasonlitasiMezok;
  readonly forrasok: readonly Forras[];
  /** Csak a magyar változatnál: melyik pontozási profilokkal játszható. */
  readonly profilok?: readonly string[];
  readonly megjegyzes?: string;
}

/** A kötelező összehasonlítási mezők — a tartalomteszt ezt ellenőrzi. */
export const OSSZEHASONLITASI_MEZOK: readonly (keyof OsszehasonlitasiMezok)[] = [
  'jatekosszam',
  'osztas',
  'lapertekek',
  'utes',
  'epites',
  'tabla',
  'pontozas',
  'gyozelmiFeltetel',
];

const PAGAT: Forras = {
  cim: 'Pagat — Cassino and related games',
  hely: 'https://www.pagat.com/fishing/cassino.html',
};

export const VALTOZATOK: readonly Valtozat[] = [
  {
    id: 'magyar',
    nev: 'Hungarian Casino',
    jatszhatosag: 'jatszhato',
    profilok: ['3+1', '2+2'],
    osszefoglalo:
      'A two-player game where you capture by matching sums. It uses a 52-card French deck and a three-card hand. There is no building, sums go up to 13, and you win with 11 points.',
    mezok: {
      jatekosszam: '2 players (in this version, you against the computer opponent).',
      osztas:
        '3 cards in each hand and 4 face-up cards on the table. New cards are dealt only when both hands are empty.',
      lapertekek: 'Ace 1, number cards their face value, jack 11, queen 12, king 13.',
      utes: 'Play one, two or three hand cards together, up to a sum of 13. Their sum must exactly match the table cards you take. One move takes one set of table cards.',
      epites: 'No building.',
      tabla:
        'If the table is empty after a capture, that is a sweep: 1 point. After a sweep, the opponent may get a second move right away.',
      pontozas:
        'Most cards 3 (or 2), most spades 1 (or 2), ten of diamonds = 2, two of spades = 1, each ace = 1, each sweep = 1.',
      gyozelmiFeltetel:
        '11 secured points, then call out "I\'m out". Points add up round by round.',
    },
    forrasok: [
      {
        cim: 'Kaszinó (card game) — Hungarian Wikipedia',
        hely: 'https://hu.wikipedia.org/wiki/Kaszin%C3%B3_(k%C3%A1rtyaj%C3%A1t%C3%A9k)',
      },
      {
        cim: 'Hungarian Electronic Library — card game collections',
        hely: 'https://mek.oszk.hu/',
      },
      PAGAT,
    ],
    megjegyzes:
      'The classic scoring profile here is `3+1` on purpose. The Hungarian Wikipedia describes `3+2`. With `3+1`, the base points add up to exactly 11, the same as the winning target.',
  },
  {
    id: 'angol-amerikai',
    nev: 'English–American Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'The most common international version: a four-card hand, building, and one hand card played per turn.',
    mezok: {
      jatekosszam: '2–4 players.',
      osztas: '4 cards in each hand and 4 face-up cards on the table.',
      lapertekek:
        'Ace 1, number cards their face value. Face cards can only be captured by the same face card.',
      utes: 'You play one hand card per turn, but it can capture several table sets of the same value.',
      epites:
        'Building is allowed: you can use a hand card to combine table cards into a "build" to capture later.',
      tabla: 'A sweep (clearing the table) is usually 1 point.',
      pontozas:
        'Most cards 3, most spades 1, ten of diamonds ("Big Casino") 2, two of spades ("Little Casino") 1, each ace 1.',
      gyozelmiFeltetel: 'Usually 21 points, over several rounds.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'royal',
    nev: 'Royal Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      "A version of English–American Casino where face cards also have number values and the ace's value is your choice.",
    mezok: {
      jatekosszam: '2–4 players.',
      osztas: '4 cards in each hand and 4 face-up cards on the table.',
      lapertekek: 'Jack 11, queen 12, king 13. The ace is 1 or 14, as the player chooses.',
      utes: 'One hand card per turn. Face cards count by their value in sums.',
      epites: 'Building is allowed, using face card values too.',
      tabla: 'A sweep is 1 point.',
      pontozas: 'Same as English–American Casino.',
      gyozelmiFeltetel: 'Usually 21 points.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'nordic',
    nev: 'Nordic Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'A Scandinavian version. Capturing and scoring differ in some ways, and the last player to capture takes the cards left on the table.',
    mezok: {
      jatekosszam: '2–4 players.',
      osztas: '4 cards in each hand and 4 face-up cards on the table.',
      lapertekek: 'Ace 1 or 14. Face cards have their own values.',
      utes: 'One hand card per turn, which can capture several table sets.',
      epites: 'Building is allowed, but with stricter rules.',
      tabla: 'A sweep scores points; how many depends on the version.',
      pontozas: 'Most cards, most spades and special cards. Details vary by region.',
      gyozelmiFeltetel: 'An agreed score, usually 16 or 21.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'krypkasino',
    nev: 'Krypkasino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'A Swedish version turned upside down: you try to avoid cards, not collect them. The fewer you take, the better.',
    mezok: {
      jatekosszam: '2–4 players.',
      osztas: '4 cards in each hand and 4 face-up cards on the table.',
      lapertekek: 'Ace 1. Face cards are captured by pairing.',
      utes: 'You can capture, but it hurts you: captured cards lower your score.',
      epites: 'No classic building.',
      tabla: 'No sweep bonus. Clearing the table costs you a penalty.',
      pontozas: 'Reversed: captured cards and scoring cards count against you.',
      gyozelmiFeltetel: 'The player with the fewest penalty points wins.',
    },
    forrasok: [PAGAT],
  },
];

export function valtozatById(id: string): Valtozat | undefined {
  return VALTOZATOK.find((v) => v.id === id);
}

export const JATSZHATOSAG_CIMKE: Record<Jatszhatosag, string> = {
  jatszhato: 'Playable',
  'csak-ismerteto': 'Reference only',
};
