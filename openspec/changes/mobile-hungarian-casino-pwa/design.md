# Design

## Context

A projekt jelenleg csak az OpenSpec-struktúrát tartalmazza, alkalmazáskód és korábbi technológiai kötöttség nincs. A proposalban meghatározott első kiadás teljesen kliensoldali, telefonközpontú, offline használható PWA; nincs backend, fiók vagy multiplayer.

A magyar Kaszinó több ponton eltér az ismertebb nemzetközi Casino-változatoktól: háromlapos kéz, több kézlap együttes kijátszása, legfeljebb 13-as csere, építés nélküli játékmenet, tábla utáni külön körsorrend és játék közbeni győzelmi bemondás. Emiatt a szabálymotor nem vehető át változtatás nélkül egy általános Casino-megvalósításból.

## Goals / Non-Goals

**Goals:**

- Egyetlen, tiszta szabályforrás szolgálja ki a játékfelületet, az oktatót és a gépi ellenfelet.
- A játékmag böngészőtől és megjelenítéstől függetlenül, determinisztikusan tesztelhető legyen.
- A mobilos felület a teljes játékot 320 CSS-pixel szélességtől használhatóvá tegye.
- Az első betöltés után minden funkció és grafika hálózat nélkül is működjön.
- A két magyar pontozási profil ugyanazt a játékmenetet használja, csak a pontsúlyok térjenek el.
- A későbbi játszható szabályváltozatok hozzáadhatók legyenek a magyar szabályok visszafejtése nélkül.

**Non-Goals:**

- Nem készül általános, felhasználók által szerkeszthető kártyajáték-motor.
- A nemzetközi változatok ebben a change-ben nem lesznek játszhatók.
- Nincs szerveroldali játék, szinkronizáció, ranglista, fiók vagy távoli telemetria.
- Nincs valósidejű multiplayer és alkalmazás-áruházi natív csomag.
- A gépi ellenfél nem törekszik tökéletes, teljes játékfát kereső játékra.

## Decisions

### 1. TypeScript, React és Vite alapú statikus kliens

Az alkalmazás TypeScriptben, React komponensekkel és Vite builddel készül. Az egység- és komponens-tesztekhez Vitest és Testing Library, a kritikus mobilos folyamatokhoz Playwright használható. A PWA-manifesztet és a Workbox-alapú service workert a Vite PWA integráció állítja elő.

Ez a kombináció gyors zöldmezős indulást, erős típusosságot, egyszerű statikus telepítést és érett PWA-támogatást ad. A keretrendszer nélküli megoldás kisebb futási méretű lenne, de az összetett kijelölési állapot, oktatási felület és hozzáférhetőség több kézi infrastruktúrát igényelne. Szerveroldali keretrendszer nem indokolt, mert nincs szerveroldali követelmény.

### 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal

A játékmag nem importál böngésző- vagy React-API-t. A felület szándékot leíró parancsot küld, a motor ellenőrzi azt, domain eseményeket állít elő, majd egy tiszta reducer hozza létre a következő állapotot.

```text
UI parancs ---> szabályellenőrzés ---> domain esemény ---> új GameState
                    |                       |
                    +--> reason code        +--> mentés / magyarázat
```

A `GameState` legalább a paklit, mindkét kezet, az asztalt, a gyűjtött lapokat, a táblákat, az osztót, a soron lévő felet, az utolsó ütőt, az aktív profilt, az osztás- és játszmapontokat, valamint a játékszakaszt tartalmazza. Minden kártyának stabil, egyedi azonosítója van, így a pakli 52 lapos invariánsa minden állapotban ellenőrizhető.

Alternatívaként a szabályok közvetlenül a React állapotkezelőibe kerülhetnének, de az megkettőzné a bot, a tutorial és a felület szabályértelmezését, és megnehezítené az exhaustív teszteket.

### 3. A szabályos lépések generálása egyetlen központi szolgáltatás

A `legalMoves(publicState, actor)` állítja elő az adott kör összes szabályos ütését vagy — ha nincs ütés — az összes megengedett egylapos lerakást. Mivel a kéz legfeljebb három lapos, a kéz nem üres részhalmazai legfeljebb heten vannak. Az asztali kombinációkat pozitív kártyaértékekkel, 13-as összegkorláttal végzett visszalépéses keresés vagy összeg szerinti dinamikus programozás állítja elő, ezért a keresés nagyobb asztalnál is korán levágható.

Az UI csak a generált lépésekből enged választani, a bot ugyanezeket pontozza, az oktató pedig ugyanezekből készít kiemelést. A parancsellenőrzés ettől függetlenül újra validál, hogy betöltött vagy hibás kliensállapot se tudjon szabálytalan eseményt létrehozni.

### 4. A magyar körsorrend explicit állapotgép

A játékmenet nem egyszerű váltott körként készül. Az állapotgép külön kezeli:

- a normál játékosi akciót;
- a tábla utáni ellenfél-akciót és az esetleges második, közvetlen akciót;
- az egyik játékos üres keze miatti várakozást;
- a mindkét kéz kiürülése utáni újraosztást;
- a talon elfogyása utáni nyílt utolsó kört;
- az asztali maradék utolsó ütőhöz rendelését;
- az osztás pontozását, a következő leosztás indítását az előző leosztás utolsó ütőjével, és a teljes játszma végét a 11. biztos pontnál.

Ez megakadályozza, hogy a ritka körsorrendi szabályok UI-feltételekben szétszórva jelenjenek meg.

### 5. Azonnali és osztásvégi pontok külön számítása

Az ászok, a káró 10, a pikk 2 és a táblák a megszerzéskor biztos pontként követhetők. A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá; egyébként az osztás végén dől el. A motor külön ad vissza biztos, várható és osztásvégi pontbontást, így a „Kint vagyok” művelet és annak tanító magyarázata ugyanarra a számításra épül.

A győzelmi küszöb biztos pontot jelent: az a pont számít, amelyet a leosztás hátralévő részében már nem lehet elvenni. A játszma több leosztásra terjed ki; a leosztások pontjai összeadódnak, és a játszma akkor ér véget, amikor valamelyik fél eléri a 11 biztos pontot. A következő leosztást az előző leosztás utolsó ütését végrehajtó fél kezdi, az első leosztásét sorsolás dönti el; osztóváltás nincs.

A pontozási profil csak a kártya- és pikktöbbség súlyát cseréli `3+1` és `2+2` között; a 11 pontos küszöb mindkettőben ugyanaz, noha a `2+2` alappontösszege 12. A klasszikus profil tudatosan marad `3+1`, eltérve a magyar Wikipédia `3+2` leírásától. Aktív játszma profilja nem módosítható. Kártyatöbbségi holtverseny 26–26 lapnál lehetséges; pikktöbbségi holtverseny a 13 pikk páratlan száma miatt nem állhat elő, ezért nincs rá rendelkezés.

### 6. A bot csak szűrt, tisztességes nézetet kap

A bot bemenete nem a teljes `GameState`, hanem egy `PlayerView`, amelyből hiányzik az emberi kéz és a talon sorrendje. A bot lapot sem számol: a `PlayerView` csak az aktuális asztalt, a bot saját kezét, a pontállást és a szabályprofilt tartalmazza, a korábban látott vagy elvitt lapok nyilvántartását nem — egyik szinten sem.

Két szint van. Az oktató szint stabil prioritásokat használ, hogy lépései jól magyarázhatók legyenek. A normál szint heurisztikus pontszámot számít a közvetlen pontlapokra, táblára, megszerzett lapokra és pikkekre, valamint egy sekély következőhelyzet-kockázatra. A két szint bármelyik játszmában választható: a magyarázat megjelenése nem a szinthez, hanem a segítség kapcsolójához tartozik, ezért kikapcsolt segítségnél az oktató szint sem magyaráz.

Az azonos pontszámú lépések közti választás injektálható véletlenforrást használ. Tesztben seedelt, normál játékban böngészős kriptográfiai véletlen szolgáltatja az értéket. A kis keresési tér miatt Web Worker nem szükséges; a bot lépése ütemezetten indul, hogy a felület előbb kirajzolhassa a gondolkodási állapotot.

### 7. A tutorial rögzített forgatókönyveket és domain reason code-okat használ

A leckék verziózott, deklaratív forgatókönyvekből állnak: kezdő játékállapot, tanítási cél, elfogadott lépések és magyarázó szövegkulcsok. A bekapcsolt segítség a szabálymotor `legalMoves` és elutasítási reason code kimenetét fordítja magyar magyarázattá, ezért nem tart fenn párhuzamos szabálykészletet. A segítség egyetlen logikai kapcsoló az alkalmazásrétegben: alapértelmezésben bekapcsolt, játék közben bármikor átállítható, és sem a szabálymotort, sem a bot szintjét nem érinti.

A szövegek tartalmi rétegben maradnak, hogy később javíthatók vagy fordíthatók legyenek a motor módosítása nélkül. Az első kiadás felületi nyelve magyar.

### 8. Verziózott helyi mentés, szerver nélkül

Az aktív játszma, beállítások, oktatási előrehaladás és statisztika külön, verziózott JSON-rekordként kerül a böngésző helyi tárába. Az állapot mérete kicsi, ezért a `localStorage` elegendő; IndexedDB csak nagyobb későbbi tartalom vagy visszajátszás esetén indokolt.

Betöltéskor sémaellenőrzés történik. Ismeretlen vagy sérült verziónál az alkalmazás nem próbál részleges állapotot futtatni: félreteszi vagy eldobhatóként jelöli a mentést, és új játékot ajánl. Minden helyi adat egy megerősített művelettel törölhető.

### 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák

A build kimenete alkalmazáshéjként előre gyorsítótárazza a futtatókódot, a magyar leckéket, a szabályismertetőket, a manifestet, ikonokat és minden használt kártya-SVG-t. Navigációs fallback biztosítja, hogy közvetlen újranyitás offline is az alkalmazást adja.

A kártyacsomag a `https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards` tároló kész, 54 lapos CC0/közkincs SVG-paklija, a licencfájljával együtt. A döntés nem feltételes: a korábbi, Byron Knoll-féle `vector-playing-cards` csomagra vonatkozó feltételes változat helyébe ez lép. A pakli helyi másolatként, forrás- és licencfájllal együtt kerül az assetek mellé; futásidőben nem történik hotlinkelés. Generált pakli legfeljebb tartalék, ha a kész pakli beszerzése nem lehetséges.

### 10. Hozzáférhető, állapotvezérelt mobilos interakció

A kártyák valódi gombként vagy gombszerű, billentyűzettel is működő vezérlőként jelennek meg magyar hozzáférhetőségi névvel. A kijelölést nem csak szín, hanem keret, pozíció és szöveges állapot is jelzi. A kéz vízszintesen részben átlapolható, az asztal tördelhető rácsot használ, az elsődleges műveletsáv pedig a képernyő biztonságos alsó területéhez igazodik.

A mozgások dekoratívak és megszakíthatók; `prefers-reduced-motion` esetén az állapotváltás animáció nélkül történik. A felület nem használ drag-and-dropot kötelező egyetlen interakcióként: érintéses kijelöléssel minden művelet végrehajtható.

### 11. Tesztstratégia szabályinvariánsokkal

A játékmag egységtesztjei lefedik a specifikáció összes példáját és a következő invariánsokat:

- egy kártya sem vész el és nem duplikálódik;
- a generált lépések mind szabályosak, és kötelező ütés mellett nincs lerakás;
- a reducer elutasított parancsnál nem módosít állapotot;
- tábla, újraosztás, utolsó kör és maradékelvitel helyes sorrendben történik;
- a bot minden elérhető állapotban a `legalMoves` egyik elemét választja;
- a pontbontás összege egyezik a profil szerinti eredménnyel.

Komponenstesztek ellenőrzik a kijelölést, magyarázatokat és helyi visszaállítást. Playwright mobil viewportokkal ellenőrzi a tutorialt, egy teljes játszmát, a PWA offline újranyitását és a 320 pixeles elrendezést. A service worker viselkedését production build ellen kell tesztelni, nem a fejlesztői szerveren.

## Risks / Trade-offs

- **[A történeti magyar szabályforrások részletekben eltérnek]** → A specifikációban rögzített profil legyen a termék igazságforrása; a források és az eltérő pontozás külön ismertetőben jelenjen meg.
- **[A több kéz- és asztali lap kombinációja növelheti a keresési teret]** → Pozitív értékek, háromlapos kéz és 13-as felső korlát alapján korai metszést és összeg szerinti indexelést kell használni.
- **[A bot túl gyengének vagy kiszámíthatónak tűnhet]** → A heurisztikákat külön modulba kell zárni, seedelt szimulációkkal mérni, azonos értékű lépések közt pedig változatosan választani.
- **[A service worker régi alkalmazásverziót tarthat cache-ben]** → Verziózott cache, aktiválás utáni régi-cache takarítás és frissítés-elérhető visszajelzés szükséges.
- **[A helyi mentési séma később változik]** → Verziómező, explicit migrációs lánc és biztonságos újrakezdési út szükséges.
- **[A kártyacsomag licencadata félreérthető lehet]** → A döntés lezárta: a nevesített CC0/közkincs pakli kerül a buildbe, a licencfájljával együtt; generált pakli csak tartalék.
- **[A sok asztali lap zsúfolttá teheti a kis kijelzőt]** → Adaptív rács, kontrollált átlapolás, fókuszált kijelölési nézet és 320 pixeles vizuális regresszióteszt szükséges.

## Migration Plan

1. A zöldmezős kliensalkalmazás és tesztkörnyezet létrehozása.
2. A tiszta magyar szabálymotor és annak egységtesztjei elkészítése UI nélkül.
3. A szabálymotorra épülő bot és tutorial-adapter hozzáadása.
4. A mobilos játékfelület, helyi mentés és szabályismertetők integrálása.
5. A nevesített CC0/közkincs SVG-pakli, manifest és offline cache bekötése.
6. Production build, mobilos end-to-end és offline ellenőrzés után statikus tárhelyre telepítés.

Mivel nincs korábbi alkalmazás vagy felhasználói adat, adat- vagy API-migráció nem szükséges. Hibás kiadás esetén az előző statikus build visszaállítható; az új mentési formátum csak verzióemeléssel aktiválható.
