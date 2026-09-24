# Proposal

## Why

A magyar Kaszinó kártyajátékhoz nincs könnyen elérhető, telefonra optimalizált alkalmazás, amely játék közben tanítja meg a hazai szabályokat, offline is használható, és világosan elkülöníti a nemzetközi szabályváltozatokat. Egy telepíthető webalkalmazás alacsony belépési küszöbbel őrizheti és taníthatja ezt a játékot anélkül, hogy alkalmazás-áruházhoz vagy felhasználói fiókhoz kötné a használatot.

## What Changes

- Létrejön egy mobilra optimalizált, telepíthető és offline használható progresszív webalkalmazás.
- Játszhatóvá válik a magyar, kétjátékos Kaszinó egy gépi ellenféllel, a háromlapos osztással, több kézlapos ütésekkel, kivétel nélkül legfeljebb 13-as kombinációkkal, táblával, több leosztásból álló játszmával és 11 biztos pontos győzelmi feltétellel.
- A klasszikus pontozás lesz az alapértelmezett: kártyatöbbség 3 pont, pikktöbbség 1 pont, káró 10 két pont, pikk 2 egy pont, minden ász egy pont, minden tábla egy pont.
- Választható magyar pontozási profilként elérhető lesz a kártyatöbbség 2 pont / pikktöbbség 2 pont változat, változatlan 11 pontos győzelmi küszöbbel; a klasszikus profil tudatosan marad `3+1`.
- Vezetett kezdőlecke és bármikor ki- és bekapcsolható játék közbeni segítség készül; a segítség alapértelmezésben be van kapcsolva.
- A felület megmutatja a szabályos kombinációkat, elmagyarázza a lépések szabályosságát, és érthető visszajelzést ad a nem megengedett műveletekről.
- A gépi ellenfél két viselkedési szintet biztosít — oktató és normál —, a szabálymotor által előállított szabályos lépésekből választva; lapot nem számol, és a szint választása független a segítség kapcsolójától.
- Az alkalmazás bemutatja és összehasonlítja a magyar Kaszinót a főbb nemzetközi Casino-változatokkal, egyértelműen jelezve, mely profilok játszhatók és melyek csak ismertetők.
- A kártyagrafikák a kész, 54 lapos CC0/közkincs SVG-pakliból (`https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards`) kerülnek az alkalmazásba, a licencfájljával együtt, helyileg csomagolva, hogy offline is rendelkezésre álljanak; generált pakli legfeljebb tartalék.
- A beállítások, az oktatási előrehaladás és a helyi eredmények a készüléken maradnak; az első kiadás nem használ fiókot, szervert vagy többjátékos módot.

## Capabilities

### New Capabilities

- `hungarian-casino-gameplay`: A magyar kétjátékos Kaszinó teljes játékmenete, szabályellenőrzése, kör- és pontkezelése.
- `guided-learning`: Vezetett leckék, bármikor kapcsolható kontextuális súgó, szabálymagyarázat és helyben tárolt tanulási előrehaladás.
- `computer-opponent`: Szabályos, kiszámítható gépi ellenfél két nehézségi szinten.
- `casino-rule-variants`: A támogatott magyar pontozási profilok kiválasztása, valamint a főbb nemzetközi szabályváltozatok ismertetése és összehasonlítása.
- `offline-mobile-pwa`: Reszponzív mobilos felület, telepíthetőség, offline működés és helyi állapotmegőrzés.

### Modified Capabilities

- Nincs.

## Impact

- Új, kliensoldali webalkalmazás és automatizált tesztkészlet készül egy jelenleg üres projektben.
- Új tartományi modell szükséges a pakli, kéz, asztal, ütések, táblák, körök, osztások, pontozás és szabályprofilok kezelésére.
- A játékfelület, az oktató és a gépi ellenfél ugyanazt a determinisztikus szabálymotort használja.
- Új PWA-manifeszt, service worker, helyi adattárolás és a helyileg csomagolt, kész CC0/közkincs SVG-kártyakészlet kerül a projektbe.
- Külső backend, hitelesítés, online multiplayer és alkalmazás-áruházi csomagolás nem része ennek a változtatásnak.
