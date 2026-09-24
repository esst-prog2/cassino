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
export const LECKE_FORMATUM_VERZIO = 1;
export const LECKEK = [
    {
        id: 'lapertekek',
        verzio: 1,
        sorrend: 1,
        cim: 'A lapok értéke',
        cel: 'kartyaertekek',
        bevezeto: 'A Kaszinóban minden lapnak számértéke van: az ász 1, a számozott lapok a névértékük, a bubi 11, a dáma 12, a király 13. Ütni úgy lehet, hogy a kijátszott kézlapok összege pontosan annyi, mint az elvitt asztali lapoké.',
        helyzetek: [
            {
                id: 'bubi',
                utasitas: 'Vidd el a bubival az 5-öst és a 6-ost.',
                allapot: {
                    kezek: { ember: ['K11'], gep: ['T13'] },
                    asztal: ['P5', 'T6', 'R13'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K11'], asztaliLapok: ['P5', 'T6'] }],
                magyarazat: 'A bubi 11 értékű, és 5 + 6 = 11. Az összegek egyeznek, az ütés szabályos.',
                tipp: 'A figurás lapok nem díszek: bubi 11, dáma 12, király 13.',
            },
            {
                id: 'kiraly',
                utasitas: 'Vidd el a királlyal a 8-ast és az 5-öst.',
                allapot: {
                    kezek: { ember: ['T13'], gep: ['K11'] },
                    asztal: ['R8', 'K5', 'P2'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['T13'], asztaliLapok: ['R8', 'K5'] }],
                magyarazat: 'A király 13 értékű: 8 + 5 = 13. Ez a legnagyobb megengedett összeg.',
                tipp: 'A 13 a felső korlát — kivétel nélkül.',
            },
        ],
    },
    {
        id: 'egylapos-utes',
        verzio: 1,
        sorrend: 2,
        cim: 'Egylapos ütés',
        cel: 'egylapos-utes',
        bevezeto: 'A legegyszerűbb ütés: egy kézlappal elviszel egy ugyanolyan értékű asztali lapot. A kijátszott és az elvitt lap is a gyűjtött lapjaid közé kerül.',
        helyzetek: [
            {
                id: 'kilences',
                utasitas: 'Vidd el a kőr 9-essel a káró 9-est.',
                allapot: {
                    kezek: { ember: ['K9'], gep: ['T13'] },
                    asztal: ['R9', 'T4', 'P3'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] }],
                magyarazat: 'Mindkét lap 9 értékű, ezért az ütés szabályos. A szín nem számít.',
                tipp: 'Az ütéshez az érték számít, nem a szín.',
            },
        ],
    },
    {
        id: 'tobblapos-utes',
        verzio: 1,
        sorrend: 3,
        cim: 'Több kézlapos ütés',
        cel: 'tobblapos-utes',
        bevezeto: 'Egyszerre legfeljebb három kézlapot játszhatsz ki, ha az összegük legfeljebb 13, és pontosan egyezik a kiválasztott asztali lapok összegével. Egy akció mindig pontosan egy asztali készletet visz el.',
        helyzetek: [
            {
                id: 'harom-meg-ot',
                utasitas: 'Vidd el a 3-assal és az 5-össel a 8-ast.',
                allapot: {
                    kezek: { ember: ['P3', 'K5', 'T7'], gep: ['T13'] },
                    asztal: ['R8', 'K4', 'P12'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['P3', 'K5'], asztaliLapok: ['R8'] }],
                magyarazat: '3 + 5 = 8, ezért a 8-as elvihető. Ugyanebben az akcióban második, külön asztali készletet nem vihetsz el.',
                tipp: 'Egy akció = egy asztali készlet.',
            },
        ],
    },
    {
        id: 'kotelezo-utes',
        verzio: 1,
        sorrend: 4,
        cim: 'A kötelező ütés',
        cel: 'kotelezo-utes',
        bevezeto: 'Ha van szabályos ütésed, ütnöd kell: lapot lerakni csak akkor lehet, ha egyetlen ütés sem képezhető.',
        helyzetek: [
            {
                id: 'nem-rakhatsz-le',
                utasitas: 'Van ütésed, ezért ütnöd kell: vidd el a 9-est.',
                allapot: {
                    kezek: { ember: ['P9', 'K2'], gep: ['T13'] },
                    asztal: ['R9', 'T7'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['P9'], asztaliLapok: ['R9'] }],
                magyarazat: 'A kettes lerakása szabálytalan lett volna, mert a 9-essel szabályos ütést tudsz képezni.',
                tipp: 'Próbáld ki a lerakást is: a rendszer elmagyarázza, miért nem megy.',
            },
        ],
    },
    {
        id: 'tabla',
        verzio: 1,
        sorrend: 5,
        cim: 'A tábla',
        cel: 'tabla',
        bevezeto: 'Ha az ütésed után az asztal üresen marad, az tábla: egy pontot ér. A tábla után az ellenfél üres asztalra lép, ezért — ha csak lerakni tud — közvetlenül még egy akciót kap.',
        helyzetek: [
            {
                id: 'ures-asztal',
                utasitas: 'Üríts ki az asztalt: vidd el az utolsó lapot.',
                allapot: {
                    kezek: { ember: ['K9', 'P2'], gep: ['T13', 'R6'] },
                    asztal: ['R9'],
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'utes', kezlapok: ['K9'], asztaliLapok: ['R9'] }],
                magyarazat: 'Az asztal kiürült, ezért táblát kaptál: egy pont. A leosztás végi maradék begyűjtése viszont soha nem tábla.',
                tipp: 'Tábla csak ütésből keletkezhet, lerakásból soha.',
            },
        ],
    },
    {
        id: 'ujraosztas',
        verzio: 1,
        sorrend: 6,
        cim: 'Újraosztás és várakozás',
        cel: 'ujraosztas',
        bevezeto: 'Új lapot csak akkor osztunk, ha MINDKÉT kéz elfogyott. Ha csak a tiéd ürült ki, megvárod az ellenfelet. Az új kört mindig az kezdi, aki az utolsó ütést végrehajtotta.',
        helyzetek: [
            {
                id: 'utolso-lap',
                utasitas: 'Nincs ütésed: rakd le az utolsó lapodat.',
                allapot: {
                    kezek: { ember: ['P3'], gep: [] },
                    asztal: ['R13'],
                    talon: ['P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
                    soronLevo: 'ember',
                    utolsoUto: 'gep',
                },
                elfogadottLepesek: [{ kind: 'lerakas', kezlap: 'P3' }],
                magyarazat: 'Mindkét kéz kiürült, ezért a rendszer három-három új lapot oszt, és az utolsó ütést végrehajtó fél kezd.',
                tipp: 'A 3-as nem ér 13-at, ezért itt nincs szabályos ütés.',
            },
        ],
    },
    {
        id: 'pontozas',
        verzio: 1,
        sorrend: 7,
        cim: 'A leosztás pontozása',
        cel: 'pontozas',
        bevezeto: 'A leosztás végén az asztali maradék az utolsó ütőé — tábla nélkül. Ezután jön a pontozás: kártyatöbbség 3, pikktöbbség 1, káró 10 két pont, pikk 2 egy pont, minden ász egy pont, minden tábla egy pont.',
        helyzetek: [
            {
                id: 'maradek',
                utasitas: 'Játszd ki az utolsó lapodat, és nézd meg a pontbontást.',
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
                magyarazat: 'A maradék az utolsó ütőé lett, tábla jóváírása nélkül, majd a rendszer tételesen kiszámolta a pontokat.',
                tipp: 'A 13 és 12 értékű lapot a 3-assal nem tudod elvinni.',
            },
        ],
    },
    {
        id: 'bemondas',
        verzio: 1,
        sorrend: 8,
        cim: 'A „Kint vagyok” bemondása',
        cel: 'bemondas',
        bevezeto: 'A játszma akkor ér véget, ha valaki eléri a 11 BIZTOS pontot, és be is mondja. Biztos pont az, amit a leosztás hátralévő részében már nem lehet elvenni: az ászok, a káró 10, a pikk 2 és a táblák. A többségi pontok csak a leosztás végén dőlnek el.',
        helyzetek: [
            {
                id: 'kint-vagyok',
                utasitas: 'Megvan a 11 biztos pontod: mondd be a győzelmet.',
                allapot: {
                    kezek: { ember: ['K5'], gep: ['T5'] },
                    asztal: ['K7'],
                    gyujtott: { ember: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'], gep: [] },
                    tablak: { ember: 4 },
                    soronLevo: 'ember',
                },
                elfogadottLepesek: [{ kind: 'bemondas' }],
                magyarazat: 'Négy ász (4) + káró 10 (2) + pikk 2 (1) + négy tábla (4) = 11 biztos pont. A bemondás lezárja a játszmát.',
                tipp: 'Korai bemondásért nem jár büntetés — a rendszer csak elmagyarázza, mi hiányzik.',
            },
        ],
    },
];
export function leckeById(id) {
    return LECKEK.find((l) => l.id === id);
}
/** Lineáris tanulási út: az előző lecke teljesítése oldja fel a következőt. */
export function kovetkezoLecke(id) {
    const aktualis = leckeById(id);
    if (!aktualis)
        return undefined;
    return LECKEK.find((l) => l.sorrend === aktualis.sorrend + 1);
}
