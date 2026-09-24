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
    nev: 'Magyar Kaszinó',
    jatszhatosag: 'jatszhato',
    profilok: ['3+1', '2+2'],
    osszefoglalo:
      'Kétjátékos, összegegyezésen alapuló játék 52 lapos francia paklival, háromlapos kézzel, építés nélkül, legfeljebb 13-as kombinációval és 11 pontos győzelmi feltétellel.',
    mezok: {
      jatekosszam: '2 játékos (ebben a kiadásban ember a gépi ellenfél ellen).',
      osztas: '3–3 kézlap és 4 nyílt asztali lap; újraosztás csak mindkét kéz kiürülése után.',
      lapertekek: 'Ász 1, számozott lapok névértékük, bubi 11, dáma 12, király 13.',
      utes: 'Egy, kettő vagy három kézlap együtt, legfeljebb 13 összegben, az asztali lapok összegével pontosan egyezve. Egy akció egy asztali készletet visz el.',
      epites: 'Nincs építés.',
      tabla:
        'Ha az ütés után az asztal üres, az tábla: 1 pont. A tábla után az ellenfél közvetlen második akciót kaphat.',
      pontozas:
        'Kártyatöbbség 3 (vagy 2), pikktöbbség 1 (vagy 2), káró 10 = 2, pikk 2 = 1, minden ász = 1, minden tábla = 1.',
      gyozelmiFeltetel:
        '11 biztos pont, „Kint vagyok” bemondásával; a pontok leosztásonként összeadódnak.',
    },
    forrasok: [
      {
        cim: 'Kaszinó (kártyajáték) — magyar Wikipédia',
        hely: 'https://hu.wikipedia.org/wiki/Kaszin%C3%B3_(k%C3%A1rtyaj%C3%A1t%C3%A9k)',
      },
      {
        cim: 'Magyar Elektronikus Könyvtár — kártyajáték-gyűjtemények',
        hely: 'https://mek.oszk.hu/',
      },
      PAGAT,
    ],
    megjegyzes:
      'A termék klasszikus profilja tudatosan `3+1`, eltérve a magyar Wikipédia `3+2` leírásától: így az alappontok összege pontosan 11, ahogy a győzelmi küszöb is.',
  },
  {
    id: 'angol-amerikai',
    nev: 'Angol–amerikai Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'A legelterjedtebb nemzetközi változat: négylapos kéz, építés, és körönként egyetlen kézlap kijátszása.',
    mezok: {
      jatekosszam: '2–4 játékos.',
      osztas: '4–4 kézlap és 4 nyílt asztali lap.',
      lapertekek: 'Ász 1, számozott lapok névértékük; a figurák csak azonos figurával vihetők el.',
      utes: 'Körönként egyetlen kézlap játszható ki, de több, azonos értékű asztali készlet is elvihető vele.',
      epites:
        'Van építés: a kézlappal az asztali lapokból későbbi elvitelre szánt „épület” rakható.',
      tabla: 'A „sweep” (az asztal kiürítése) jellemzően 1 pont.',
      pontozas:
        'Legtöbb lap 3, legtöbb pikk 1, káró 10 („Big Casino”) 2, pikk 2 („Little Casino”) 1, minden ász 1.',
      gyozelmiFeltetel: 'Jellemzően 21 pont, több leosztáson át.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'royal',
    nev: 'Royal Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'Az angol–amerikai Casino változata, amelyben a figurás lapoknak is számértékük van, és az ász értéke választható.',
    mezok: {
      jatekosszam: '2–4 játékos.',
      osztas: '4–4 kézlap és 4 nyílt asztali lap.',
      lapertekek:
        'Bubi 11, dáma 12, király 13; az ász 1 vagy 14 lehet a játékos választása szerint.',
      utes: 'Körönként egy kézlap; a figurák értékük szerint vesznek részt az összegzésben.',
      epites: 'Van építés, a figurák értékével is.',
      tabla: 'A sweep 1 pont.',
      pontozas: 'Mint az angol–amerikai Casinóban.',
      gyozelmiFeltetel: 'Jellemzően 21 pont.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'nordic',
    nev: 'Nordic Casino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'Skandináv változat, amelyben a lapok elvitele és a pontkategóriák részben eltérnek, és az utolsó ütő viszi az asztali maradékot.',
    mezok: {
      jatekosszam: '2–4 játékos.',
      osztas: '4–4 kézlap és 4 nyílt asztali lap.',
      lapertekek: 'Ász 1 vagy 14; a figuráknak saját értékük van.',
      utes: 'Körönként egy kézlap, több asztali készlet elvitelével.',
      epites: 'Van építés, de a szabályai szigorúbbak.',
      tabla: 'A sweep pontot ér, változattól függő súllyal.',
      pontozas: 'Lap- és pikktöbbség, különleges lapok; a részletek régiónként eltérnek.',
      gyozelmiFeltetel: 'Megállapodás szerinti pontszám, jellemzően 16 vagy 21.',
    },
    forrasok: [PAGAT],
  },
  {
    id: 'krypkasino',
    nev: 'Krypkasino',
    jatszhatosag: 'csak-ismerteto',
    osszefoglalo:
      'Fordított logikájú svéd változat: a cél a lapok elkerülése, nem a gyűjtésük — aki kevesebbet visz, jobban jár.',
    mezok: {
      jatekosszam: '2–4 játékos.',
      osztas: '4–4 kézlap és 4 nyílt asztali lap.',
      lapertekek: 'Ász 1; a figurák párosítással vihetők el.',
      utes: 'Ütni lehet, de nem előnyös: a megszerzett lapok rontják az eredményt.',
      epites: 'Nincs klasszikus építés.',
      tabla: 'Nincs sweep-jutalom; az asztal kiürítése büntetést von maga után.',
      pontozas: 'Fordított: a gyűjtött pontlapok és lapok mínuszt érnek.',
      gyozelmiFeltetel: 'A legkevesebb büntetőpontot gyűjtő fél nyer.',
    },
    forrasok: [PAGAT],
  },
];

export function valtozatById(id: string): Valtozat | undefined {
  return VALTOZATOK.find((v) => v.id === id);
}

export const JATSZHATOSAG_CIMKE: Record<Jatszhatosag, string> = {
  jatszhato: 'Játszható',
  'csak-ismerteto': 'Csak ismertető',
};
