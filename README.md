# Magyar Kaszinó — telepíthető, offline PWA

Kétjátékos magyar Kaszinó kártyajáték telefonra: vezetett tanulás, bármikor kapcsolható
segítség, kétszintű gépi ellenfél, két magyar pontozási profil és a főbb nemzetközi
Casino-változatok ismertetője. Fiók, szerver és alkalmazás-áruház nélkül; az első betöltés
után teljes egészében offline.

## Gyors indulás

Node 20 vagy újabb szükséges.

```bash
npm install            # függőségek
npm run dev            # fejlesztői szerver (http://localhost:5173)
npm run build          # production build a dist/ könyvtárba
npm run preview        # a production build kiszolgálása (http://localhost:4173)
```

## Minőségi kapuk

```bash
npm run format:check   # Prettier
npm run lint           # ESLint (a domain réteg React- és böngészőtiltása is itt van)
npm run typecheck      # szigorú TypeScript
npm test               # Vitest: egység-, tartalom- és komponenstesztek
npm run test:e2e       # Playwright: mobil (Pixel 5) és 320 pixeles viewport
npm run verify         # mind egyben, a production buildet is beleértve
```

A Playwright első futtatása előtt:

```bash
npx playwright install chromium
```

A service worker viselkedését (offline újranyitás, előzetes gyorsítótárazás) a Playwright a
production build ellen ellenőrzi — a fejlesztői szerveren a PWA ki van kapcsolva.

## Architektúra

```text
src/
  domain/        tiszta szabálymotor — nincs React- és böngésző-API
  application/   gépi ellenfél, játékosnézet, segítség, beállítások, tanulási előrehaladás
  content/       magyar szövegek, lecke-forgatókönyvek, szabályváltozat-ismertetők
  persistence/   verziózott localStorage-rekordok sémaellenőrzéssel
  ui/            React komponensek, képernyők, stílus
```

- A `domain` réteg tisztaságát ESLint-szabály **és** architektúrateszt is őrzi
  (`src/architektura.test.ts`).
- A felület parancsot küld, a motor validál, domain eseményt állít elő, majd egy tiszta
  reducer hozza létre a következő állapotot. Elutasításkor az állapot bitre változatlan
  marad, és a hívó okkódot kap, amelyet a tartalmi réteg fordít magyar magyarázattá.
- A szabályos lépéseket egyetlen központi generátor állítja elő; ugyanazt használja a
  felület, a gépi ellenfél és a segítség, így nincs három párhuzamos szabályértelmezés.
- A véletlen injektálható: tesztben seedelt forrás, böngészőben kriptográfiai véletlen.

## A megvalósított szabályok

- 52 lapos francia pakli, 3–3 kézlap, 4 nyílt asztali lap; újraosztás csak mindkét kéz
  kiürülése után, az utolsó ütő kezdésével.
- Ász 1, számozott lapok névértékük, bubi 11, dáma 12, király 13.
- Legfeljebb három kézlap együtt, összegük **kivétel nélkül legfeljebb 13**, pontosan
  egyezve a kiválasztott asztali lapok összegével. Egy akció pontosan egy asztali készletet
  visz el; ugyanaz a készlet más kézlap-részhalmazzal külön lépés.
- Ütés kötelező, ha képezhető; különben pontosan egy lap lerakása.
- Tábla az asztal kiürítéséért; tábla után az ellenfél közvetlen második akciót kaphat,
  amely ütés is lehet, és újabb táblát adhat.
- A talon kiürülése után nyílt utolsó kör; az asztali maradék az utolsó ütőé, tábla nélkül.
- Pontozás: kártyatöbbség 3 (vagy 2), pikktöbbség 1 (vagy 2), káró 10 = 2, pikk 2 = 1,
  minden ász = 1, minden tábla = 1. 26–26 kártyatöbbségi holtversenyért nem jár pont;
  pikktöbbségi holtverseny a 13 pikk páratlan száma miatt nem állhat elő.
- A játszma több leosztásból áll, a pontok összeadódnak, és a 11. **biztos** pont elérésekor
  a „Kint vagyok” bemondásával zárul. A bemondás elmulasztásáért és a hamis bemondásért
  nem jár következmény.

## Szabályforrások

- Kaszinó (kártyajáték) — magyar Wikipédia:
  <https://hu.wikipedia.org/wiki/Kaszin%C3%B3_(k%C3%A1rtyaj%C3%A1t%C3%A9k)>
- Magyar Elektronikus Könyvtár kártyajáték-gyűjteményei: <https://mek.oszk.hu/>
- Pagat — Cassino and related games: <https://www.pagat.com/fishing/cassino.html>

A termék klasszikus profilja tudatosan `3+1` (kártyatöbbség 3, pikktöbbség 1), eltérve a
magyar Wikipédia `3+2` leírásától: így az alappontok összege pontosan 11, ahogy a győzelmi
küszöb is. A `2+2` választható profilként érhető el, változatlan 11 pontos küszöbbel.
A források és az eltérések az alkalmazás „Szabályok” képernyőjén is megjelennek.

## Kártyagrafikák licence

A pakli a
[Public-Domain-and-CC0-Playing-Cards](https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards)
tároló kész, 54 lapos **CC0 1.0 Universal** (közkincs) SVG-készlete. Ebből az 52 használt
lap és egy hátlap került a projektbe, helyi másolatként:

- fájlok: `public/kartyak/<azonosító>.svg` (pl. `P1.svg` = pikk ász, `R10.svg` = káró 10)
- forrás- és licencleírás: `public/kartyak/FORRAS.md`
- a licenc teljes szövege: `public/LICENC-kartyak.txt`

Futásidőben nincs hotlinkelés: minden grafikát a saját build szolgál ki, és a service worker
előre gyorsítótárazza.

## Statikus telepítés

A `npm run build` kimenete (`dist/`) bármely statikus tárhelyre feltölthető. Követelmények:

- **HTTPS** — a telepíthetőséghez és a service worker regisztrációjához.
- A build relatív útvonalakat használ (`base: './'`), így alkönyvtárból is kiszolgálható.
- Az alkalmazás hash-alapú útválasztót használ, ezért a mély útvonalakhoz (`/#/jatek`)
  nincs szükség szerveroldali átirányításra; a service worker navigációs fallbackje az
  offline újranyitást is biztosítja.

## Adatvédelem

Nincs felhasználói fiók, backend, analitika és játékadatot továbbító hálózati kérés. Minden
beállítás, tanulási előrehaladás, helyi eredmény és mentett játszma a készüléken marad, és a
Beállítások képernyőn egyetlen megerősített művelettel törölhető.

## Specifikáció

- Narratív specifikáció: `openspec/changes/mobile-hungarian-casino-pwa/`
- Műszaki modell: `.kotta/spec/` (184 node, 11 forma)
- A megvalósítás során önállóan meghozott döntések: [DECISIONS.md](DECISIONS.md)

## License

This project is licensed under the MIT + No Capture License
(MITNC-1.1).

We support reciprocal access to AI research and development
capabilities.

See [LICENSE](LICENSE) for the full terms.
