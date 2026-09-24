# Tasks

## 1. Projektalap és minőségi kapuk

- [x] 1.1 Hozd létre a Vite + React + TypeScript alkalmazást a projekt gyökerében, és ellenőrizd, hogy a fejlesztői szerver és a production build is hibamentesen elindul.
- [ ] 1.2 Állítsd be a Vitest, Testing Library és Playwright tesztkörnyezetet, és ellenőrizd egy-egy minimális unit-, komponens- és böngészőteszttel mindhárom futtatót.
- [x] 1.3 Állíts be formázási, lintelési és szigorú TypeScript-ellenőrzést, és ellenőrizd, hogy a tiszta projekt minden minőségi parancson átmegy.
- [x] 1.4 Alakítsd ki a `domain`, `application`, `content`, `persistence` és `ui` modulhatárokat, és architektúrateszttel vagy importszabállyal ellenőrizd, hogy a `domain` nem függ React- vagy böngésző-API-tól.

## 2. Kártyamodell és szabályprofilok

- [x] 2.1 Implementáld az 52 egyedi lap típusait, magyar megnevezését, értékét és a teljes pakli előállítását; egységteszttel ellenőrizd a 4x13 egyedi lapot és az A=1, B=11, D=12, K=13 értékeket.
- [x] 2.2 Készíts injektálható keverési/véletlen interfészt production és seedelt teszt megvalósítással; teszttel ellenőrizd a reprodukálhatóságot és a pakli megmaradását.
- [x] 2.3 Definiáld a klasszikus magyar `3+1` és alternatív `2+2` szabályprofilt; egységteszttel ellenőrizd, hogy csak a kártya- és pikktöbbség pontsúlya tér el.
- [x] 2.4 Definiáld a verziózott `GameState`, parancs, esemény és reason-code típusokat; típusellenőrzéssel és állapot-fixture tesztekkel igazold a szükséges játékszakaszok reprezentálhatóságát.

## 3. Magyar Kaszinó szabálymotor

- [x] 3.1 Implementáld a legfeljebb három kézlap és a legfeljebb 13 összegű asztali kombinációk előállítását; táblázatos tesztekkel ellenőrizd az egylapos, többlapos, figurás és 13 feletti eseteket.
- [x] 3.2 Implementáld a központi `legalMoves` generátort a kötelező ütés és az ütés hiányában engedett egylapos lerakás szabályával; egységteszttel ellenőrizd, hogy ütés mellett nem ad vissza lerakást.
- [x] 3.3 Implementáld a parancsvalidációt és a változtathatatlan reducer-folyamot; teszttel ellenőrizd, hogy érvénytelen parancs reason code-ot ad és nem módosítja az állapotot.
- [x] 3.4 Implementáld az osztást, a normál körváltást, az egyik üres kéz várakozását és a mindkét kéz kiürülése utáni újraosztást; állapotgép-tesztekkel ellenőrizd az utolsó ütő kezdési jogát és az első leosztás sorsolt kezdőjét.
- [x] 3.5 Implementáld a táblát és az ellenfél tábla utáni legfeljebb két közvetlen akcióját; tesztekkel fedd le a lerakás–lerakás, lerakás–ütés, a második akcióval keletkező újabb tábla és a kézhiány miatti megszakítás eseteit.
- [x] 3.6 Implementáld a nyílt utolsó kört és az asztali maradék utolsó ütőhöz rendelését; teszttel ellenőrizd, hogy a maradékelvitel nem hoz létre táblát.
- [x] 3.7 Implementáld a teljes tételes pontszámítást mindkét profillal, beleértve a 26–26 kártyatöbbségi holtversenyt; fixture-tesztekkel ellenőrizd minden pontkategória és a `3+1`/`2+2` eredményét, és hogy pikktöbbségi holtversenyre nincs ág.
- [x] 3.8 Implementáld a biztos pontok követését és a 11 biztos pontos „Kint vagyok” validációját mindkét profilban; tesztekkel ellenőrizd a 27. kártya, 7. pikk, különleges lapok, táblák, szabályos, korai és elmulasztott bemondás eseteit, és hogy sem a mulasztásnak, sem a hamis bemondásnak nincs következménye.
- [x] 3.9 Implementáld a több leosztásból álló játszmát: leosztásonként összeadódó pontok, új leosztás az előző utolsó ütőjével. Adj invariáns- és szimulációs teszteket több teljes, seedelt játszmára; ellenőrizd, hogy egyetlen lap sem vész el vagy duplikálódik, minden állapotból van szabályos folytatás, és a játszma a 11. biztos pontnál véget ér.

## 4. Gépi ellenfél

- [x] 4.1 Készíts rejtett információktól megtisztított `PlayerView` nézetet a bot számára; teszttel igazold, hogy nem tartalmazza az emberi kéz lapjait, a talon sorrendjét és a korábban látott lapok nyilvántartását sem.
- [x] 4.2 Implementáld az oktató bot stabil prioritásait és a választott lépés magyarázati adatait, és kösd a magyarázat megjelenítését a segítség kapcsolójához; seedelt tesztekkel ellenőrizd a reprodukálható, mindig szabályos döntéseket és azt, hogy kikapcsolt segítségnél az oktató szint sem magyaráz.
- [x] 4.3 Implementáld a normál bot heurisztikáját a pontlapok, tábla, kártya- és pikknyereség és következőhelyzet-kockázat alapján; célzott tesztekkel ellenőrizd a pontszerző lépés előnyben részesítését és a két szint elkülönülését.
- [x] 4.4 Futtass sokállapotos bot-szimulációt és teljesítménymérést; ellenőrizd, hogy minden választás szerepel a `legalMoves` eredményében és a döntés a célmobilra szánt egy másodperces kereten belül marad.

## 5. Oktatási tartalom és szabályismertetők

- [ ] 5.1 Definiáld a verziózott tutorial-forgatókönyv formátumát és készíts leckéket a lapértékekhez, egylapos és többlapos ütéshez, kötelező ütéshez, táblához, újraosztáshoz, pontozáshoz és bemondáshoz; tartalomteszttel ellenőrizd minden hivatkozott kártya és elfogadott lépés érvényességét.
- [ ] 5.2 Készíts magyar magyarázatleképezést minden játékosi validációs reason code-hoz; teszttel ellenőrizd, hogy nincs felhasználónak megjelenő, lefordítatlan hibakód.
- [ ] 5.3 Implementáld a bekapcsolt segítség szabályoskéz- és asztalikombináció-kiemelését a `legalMoves` alapján; komponensteszttel ellenőrizd a fokozatos felfedést és az összegmagyarázatot.
- [ ] 5.4 Írd meg a magyar, angol–amerikai, Royal, Nordic és Krypkasino strukturált ismertetőjét és forrásjegyzékét; tartalomteszttel ellenőrizd a kötelező összehasonlítási mezőket és a játszható/csak ismertető címkéket.
- [ ] 5.5 Implementáld a lecketeljesítés, segítséghasználat és a kikapcsolt segítséggel befejezett játszmák számlálásának alkalmazási logikáját; egységteszttel ellenőrizd a folytatást és a külön törölhető tanulási előrehaladást.

## 6. Mobilos felület és játékfolyam

- [ ] 6.1 Készíts mobil-first alkalmazáshéjat kezdőoldallal, tanulás, új játék, folytatás, szabályok és beállítások útvonalakkal; böngészőteszttel ellenőrizd a vissza-/előrenavigációt és a közvetlen útvonalbetöltést.
- [ ] 6.2 Készíts hozzáférhető kártyakomponenst helyi SVG-képpel, magyar képernyőolvasó-névvel, billentyűzetes működéssel és nem csak színre épülő állapotjelzéssel; komponensteszttel ellenőrizd a neveket és interakciókat.
- [ ] 6.3 Készíts reszponzív játéktáblát a gépi kéz, talon, asztal, emberi kéz, pontállás és műveletsáv számára; vizuális vagy Playwright-teszttel ellenőrizd 320, 375 és 768 CSS-pixel szélességen vízszintes oldalmozgatás nélkül.
- [ ] 6.4 Implementáld a kéz- és asztali lapok kijelölését, ütés megerősítését, lerakást, segítségkérést és „Kint vagyok” műveletet; komponens- és integrációs tesztekkel ellenőrizd a szabályos és elutasított folyamatokat.
- [ ] 6.5 Kösd be a botkört gondolkodási állapottal és az oktató magyarázattal; fake-timer teszttel ellenőrizd, hogy a felület nem blokkol és a játékos nem léphet a bot köre alatt.
- [ ] 6.6 Készíts leosztás- és játszmaösszegző nézetet tételes pontbontással, új játék és visszanézés lehetőségével; integrációs teszttel ellenőrizd mindkét pontozási profilt.
- [ ] 6.7 Készíts beállítási, szabályprofil-, bot-szintválasztó és segítség-kapcsoló felületet; teszttel ellenőrizd, hogy a profilváltás csak új játszmára hat, az aktív profil játék közben látható, a segítség alapértelmezésben be van kapcsolva, játék közben bármikor átállítható, és a szintválasztás ettől független.
- [ ] 6.8 Kösd be a vezetett leckéket és a tanulási áttekintőt; end-to-end teszttel ellenőrizd egy lecke teljesítését, a következő feloldását és a visszatérés utáni állapotot.

## 7. Helyi mentés, assetek és PWA

- [ ] 7.1 Implementáld a verziózott helyi adattárat az aktív játszma, beállítások, tanulási előrehaladás és statisztika külön rekordjaival; egységteszttel ellenőrizd a round-trip mentést és a sérült vagy ismeretlen verzió biztonságos kezelését.
- [ ] 7.2 Kösd be az automatikus játékmentést, a folytatást, valamint a részleges és teljes adattörlést; böngészőteszttel ellenőrizd az oldal-újratöltés utáni konzisztens folytatást és a megerősített törlést.
- [ ] 7.3 Szerezd be a `https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards` tároló kész, 54 lapos CC0/közkincs SVG-kártyakészletét, helyezd el helyileg, és mellékeld a forrás- és licencdokumentumot; ellenőrizd, hogy mind az 52 használt lap és a hátlap buildelhető külső URL nélkül.
- [ ] 7.4 Készíts PWA-manifesztet, maszkolható és szabványos ikonokat, theme/safe-area beállításokat és standalone módot; PWA-audittal ellenőrizd a telepíthetőségi feltételeket HTTPS production builden.
- [ ] 7.5 Állítsd be a verziózott service worker cache-t az alkalmazáshéjhoz, leckékhez, szabályokhoz és kártyákhoz, régi-cache takarítással és frissítési jelzéssel; production Playwright-teszttel ellenőrizd az első betöltés utáni teljes offline újranyitást.

## 8. Hozzáférhetőség és kiadási ellenőrzés

- [ ] 8.1 Ellenőrizd és javítsd a teljes billentyűzetes használatot, fókuszsorrendet, élő státuszüzeneteket, kontrasztot és `prefers-reduced-motion` viselkedést; automatizált accessibility audit és manuális billentyűzetes próba legyen hibamentes.
- [ ] 8.2 Készíts végponttól végpontig tesztet a tutorial első leckéjére, a segítség játék közbeni ki- és visszakapcsolására, egy teljes játszmára és a „Kint vagyok” lezárásra; ellenőrizd, hogy a tesztek mobil viewporton stabilan átmennek.
- [ ] 8.3 Ellenőrizd production buildben, hogy játék és tanulás közben nincs backend-, analitikai vagy külső assetkérés; hálózati naplóteszttel igazold, hogy az első cache-elés után offline működik.
- [ ] 8.4 Futtasd a teljes typecheck, lint, unit, komponens, end-to-end, production build és OpenSpec-validációs parancsokat; csak akkor jelöld késznek, ha minden ellenőrzés hibamentes.
- [ ] 8.5 Dokumentáld a helyi fejlesztést, tesztelést, statikus telepítést, szabályforrásokat és assetlicencet a README-ben; friss környezetből követett dokumentációval ellenőrizd a build reprodukálhatóságát.
