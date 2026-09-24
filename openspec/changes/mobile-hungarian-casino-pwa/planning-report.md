# Tervezési jelentés — a cassino műszaki modellje

A `change/` OpenSpec-csomagból és a `narrative.md` beszélgetésből 171 specifikációs node készült
a `.kotta/spec/` alá, 11 formában. Az operátor 2026-09-24-i 14 döntésének átvezetése után 185 node
volt: 42 meglévő node módosult (egy át is lett nevezve), 14 pedig új.

Egy javító menet ezután helyreigazította a 10–13. döntést, mert az előző menet ezt a négyet az ágens
saját javaslata alapján vezette át, emberi válasz nélkül — és kettő közülük másként dőlt el.
A javítás után **184 node** van: 4 node törölve (a „könnyű” gépi szint szabálya és példája, valamint
az oktató bot gyakorlómódhoz kötése és annak példája), 3 új node mintázva (a kapcsolható segítség
szabálya és két példája), 19 node módosult — ebből 3 át is lett nevezve. A `kotta validate` hibátlanul
lefut, és `kotta questions` szerint egyetlen entitás sem hagy nyitott kérdést.

| Forma | Darab |
| --- | --- |
| actor | 4 |
| goal | 4 |
| use-case | 13 |
| user-story | 9 |
| entity | 17 |
| state-machine | 5 |
| business-rule | 34 |
| example | 64 |
| interface | 7 |
| quality-attribute | 8 |
| glossary-term | 19 |

Levezetettség: 163 `stated`, 21 `partly-inferred`, 0 `inferred`.
Döntés eredete: 67 `human`, 43 `agent-proposed-human-approved`, 74 `agent-decided`.

Az `inferred` szint azért üres, mert amit egyik forrás sem mondott ki, azt nem írtam node-ba:
vagy a node egy szakaszán belül rögzítettem a hiányt, vagy ide, a nyitott kérdések közé került.

---

## Az operátor döntései (2026-09-24)

Az alábbi 14 döntés a change-deltákba és a modellbe is át van vezetve. A modellben minden érintett
node `Derivation` szakasza `Level: stated`, a forrás az adott döntés, a `Decided-by` pedig
mind a 14 döntésnél `human`. A 10–13. döntés eredetileg az ágens javaslataként került be
`agent-proposed-human-approved` jelöléssel; ezt a javító menet helyreigazította, mert az operátor
azóta a saját szavaival válaszolt, és a 10. és a 12. döntés másként dőlt el.

1. A játszma több leosztásból áll; a pontok leosztásonként összeadódnak, a játszma 11 pontnál ér véget.
2. A 11 pontos küszöb biztos pontot jelent; a többségi pontok a leosztás végén dőlnek el.
3. A bemondás elmulasztásáért és a hamis bemondásért nincs következmény.
4. A többségi holtverseny szabálya csak a kártyatöbbségre vonatkozik; a pikkes ág törölve.
5. A következő leosztást az előző leosztás utolsó ütője kezdi; az elsőt sorsolás dönti el, osztóváltás nincs.
6. Egy akció pontosan egy asztali készletet visz el; ugyanaz a készlet más kézlappal külön lépés.
7. A `2+2` profilban is 11 pont a küszöb.
8. A tábla utáni második akció ütés is lehet, és újabb táblát adhat.
9. A gépi ellenfél nem számol lapot.
10. **Két botszint van: oktató és normál.** („botszintek: KETTŐ, nem három. Marad az oktató és a
    normál szint.") A „könnyű” szint kikerült a specből és a modellből is.
11. A 13-as korlát kivétel nélkül érvényes. („a 13-as korlát szigorú, kivétel nélkül.")
12. **A segítség kapcsoló, nem a bot szintjéhez kötött.** („az lenne a gyakorlás, hogy induláskor
    segít (látom az osztást és elmondja, mit tehetek), és kinyomhatom, ha már tudom a szabályokat")
    A segítség alapértelmezésben be van kapcsolva, játék közben bármikor átállítható, és független
    a gépi nehézségi szinttől; az „oktató bot csak gyakorlómódban" megkötés kikerült.
13. A kártyacsomag kész CC0/közkincs pakli. („kész CC0 pakli, nem generált és nem feltételes.")
    Nevesítve: `https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards`, 54 lap,
    a licencfájljával együtt; generált pakli legfeljebb tartalék.
14. A klasszikus profil marad `3+1`; a `2+2` a választható profil.

---

## Nyitott kérdések (10 nyitott, 12 eldöntve)

Minden tétel egy olyan pont, ahol a forma kérdezett valamit. Az eldöntött tételeket az őket lezáró
operátori döntés jelöli; a többi továbbra is nyitva áll.

1. **Mérhető alap- és célérték a célokhoz.** A goal forma kérdése: *„Honnan tudjuk meg, hogy a cél
   teljesült?"* Mind a négy cél node — `A kezdő játékos játék közben megtanulja a magyar Kaszinót`,
   `A magyar Kaszinó telefonon, hálózat nélkül végigjátszható`,
   `A magyar szabály és a nemzetközi Casino-változatok elkülöníthetők`,
   `Használat fiók, szerver és alkalmazás-áruház nélkül` — `Baseline and target` szakaszában csak
   annyi áll, hogy a projekt zöldmezős. Sem a proposal, sem a narratíva nem ad számot: hány
   teljesített lecke, hány segítség nélküli játszma, milyen elfogadottság számít sikernek.

2. **Hány leosztásból áll egy játszma?** A `A játszma életciklusa` állapotgép `Leosztás pontozva`
   állapotából nincs kimenő átmenet arra az esetre, ha egyik fél sem érte el a 11 pontot. A
   `Játszma` és a `Leosztás` entitás invariánsai ezt nyitva hagyják. A `design.md` külön említ
   „osztás- és játszmapontot", a spec-delta viszont csak egy leosztás életútját írja le.

   **Eldöntve — 1. döntés:** a játszma több leosztásból áll, a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.

3. **Ki kezd, és ki oszt a leosztás elején?** Az `Az új kört az utolsó ütést végrehajtó fél kezdi`
   szabály csak az újraosztás utáni körre vonatkozik. A követelmény annyit ír, hogy a rendszer
   „kijelöli a kezdő játékost" — hogy milyen szabály szerint, azt semmi nem mondja meg. Az osztó
   szerepe csak a `design.md` `GameState`-felsorolásában bukkan fel.

   **Eldöntve — 5. döntés:** minden további leosztást az előző leosztás utolsó ütője kezd, az első leosztás kezdőjét sorsolás dönti el, osztóváltás pedig nincs.

4. **Összpont vagy biztos pont a győzelmi küszöb?** A `Győzelem 11 pontnál, bemondással` szabály és
   a `Győzelem bemondása` használati eset 2b alternatívája ugyanazt a feszültséget hordozza: a
   követelmény „11 összpontot" ír, a hozzá tartozó forgatókönyv „11 biztos pontot". Lásd még az
   Ütközések 2. pontját.

   **Eldöntve — 2. döntés:** a küszöb biztos pontot jelent; a követelmény törzse és a forgatókönyve erre lett összehangolva.

5. **Mi történik, ha valaki eléri a 11 pontot, de nem mond be?** A `Győzelem 11 pontnál, bemondással`
   szabály `Scope` szakasza ezt kifejezetten nyitva hagyja. A bemondás játékosi művelet, de a
   mulasztás következménye sehol nincs leírva.

   **Eldöntve — 3. döntés:** a bemondás elmulasztásának nincs következménye, a játszma folytatódik.

6. **Jár-e következmény a hamis bemondásért?** A `A korai bemondás nem zárja le a játszmát` szabály
   szerint a rendszer csak magyaráz. Hogy ennek van-e bármi ára a játszmában — a legtöbb hasonló
   játékban van —, egyik forrás sem mondja meg.

   **Eldöntve — 3. döntés:** a hamis bemondásért sem jár következmény; a rendszer csak elmagyarázza, miért nem szabályos.

7. **A `2+2` profilban is 11 pont a cél?** A `Alternatív magyar 2+2 pontozás` szabály `Inferred`
   sora és a `Pontszámító` interfész `Failures` szakasza rögzíti: a klasszikus profil alappontjainak
   összege pontosan 11, a `2+2` profilé 12. A követelmény csak annyit ír, hogy „minden más
   változatlan marad"; hogy a küszöb is változatlan-e, nincs kimondva.

   **Eldöntve — 7. döntés:** a `2+2` profilban is 11 pont a küszöb.

8. **A tábla utáni közvetlen akciók pontos határa.** A `A tábla utáni körsorrend` szabály és a
   `A leosztás körmenete` állapotgép `Tábla utáni akció` → `Tábla utáni akció` átmenete ott áll meg,
   ameddig a forrás elér. Nyitva maradt: a második akció lehet-e maga is lerakás, és ha a közvetlen
   akciók során ismét kiürül az asztal, keletkezik-e tábla.

   **Eldöntve — 8. döntés:** a második akció lehet ütés is, és ha ezzel ismét kiürül az asztal, az újabb tábla.

9. **Egy kézlap elvihet-e két külön asztali készletet?** Az `Egy akció pontosan egy cserét hajt
   végre` szabály ezt kizárja, de indoklás nélkül: a forgatókönyv szövege az egyetlen forrás.
   A nemzetközi Casino-változatokban ez megengedett, tehát nem magától értetődő.

   **Eldöntve — 6. döntés:** egy akció pontosan egy asztali készletet visz el.

10. **Számít-e külön lépésnek ugyanaz az asztali készlet két különböző kézlap-részhalmazzal?**
    A `Szabályos lépések generátora` interfész `Failures` szakaszában rögzítve. A lépések
    azonosságának definíciója nélkül a bot értékelése és a segítség kiemelése is kétértelmű.

    **Eldöntve — 6. döntés:** ugyanaz az asztali készlet más kézlap-részhalmazzal külön lépésnek számít.

11. **Mit jelent a „korábban nyilvánossá vált lapok" halmaza?** A `A gépi ellenfél döntési bemenete`
    interfész `Failures` szakasza. A már elvitt lapok memóriája beletartozik-e, azaz lapszámláló
    lehet-e a bot — ez a nehézségi szintet érdemben befolyásolja.

    **Eldöntve — 9. döntés:** a gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja, oktató és normál szinten is.

12. **Mi történik, ha a helyi tár nem elérhető vagy betelt?** A `Verziózott helyi adattár` interfész
    `Failures` szakasza. Privát böngészési módban a `localStorage` írása dobhat; a specifikáció csak
    a verzióhibát kezeli.

13. **Mit tesz a frissítés egy futó játszmával?** Az `Alkalmazáshéj-gyorsítótár` interfész és az
    `Az alkalmazáshéj telepítési és offline állapotai` állapotgép `Frissítés elérhető` állapota.
    A `design.md` csak kockázatként említi a régi gyorsítótárat; követelmény nincs rá.

14. **Hány lecke van, és milyen sorrendben oldódnak fel?** A `Lecke` entitás invariánsai, a
    `Lecke-forgatókönyv formátum` interfész és a `A lecke állapotai` állapotgép `Zárolt` állapota
    egyaránt ezen a hiányon áll. A követelmény „a következő tanulási lépést" említi, de a lecketérkép
    sehol nincs leírva.

15. **Hogyan viszonyul a tanulási előrehaladás törlése a teljes adattörléshez?** A `Helyi adatok
    törlése` használati eset 1b alternatívája. Két forrás két külön törlési műveletet ír elő, de a
    viszonyukat egyik sem tisztázza.

16. **Melyik segítségi módhoz melyik gépi nehézségi szint tartozik?** A korábbi `A gyakorló és a
    normál mód segítségi különbsége` szabály `Scope` szakasza. Két független tengely — segítségi mód
    és oktató/normál bot — kapcsolata nem volt kimondva. Lásd az Ütközések 6. pontját is.

    **Eldöntve — 12. döntés:** a kérdés maga volt rosszul feltéve. Nincs „segítségi mód”, amelyhez
    szint tartozna: a segítség egy kapcsoló, amely alapértelmezésben be van kapcsolva, játék közben
    bármikor átállítható, és **független** a gépi nehézségi szinttől. A modellben ezt
    `A segítség bármikor ki- és bekapcsolható` és `A bekapcsolt és a kikapcsolt segítség különbsége`
    mondja ki; az oktató bot gyakorlómódhoz kötése törölve.

17. **Mit mér a „befejezett gyakorlójátékok" számláló, és mik a „helyi eredmények"?**
    A `Tanulási előrehaladás megőrzése` user story `Notes` szakasza. A statisztika tartalmát egyik
    forrás sem definiálja.

18. **Mely konkrét szabályforrások kerülnek az ismertetők mellé?** A `Szabályforrások megtekintése`
    user story és a `A szabályismertetők forrásainak feltüntetése` szabály. A narratíva megnevez
    kettőt — MEK és Pagat —, a change viszont csak a feltüntetés kötelezettségét írja elő, listát
    nem; ezért nem írtam bele a modellbe.

19. **Melyik kártyacsomag kerül a buildbe?** Nem tudtam node-ba írni: a `design.md` 9. pontja
    feltételes döntést adott (Byron Knoll-féle pakli, ha a public domain eredet reprodukálhatóan
    dokumentálható, egyébként CC0 tartalék).

    **Eldöntve — 13. döntés:** kész CC0/közkincs pakli kerül a buildbe, nevesítve:
    `https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards` 54 lapos SVG-paklija,
    a licencfájljával együtt. A döntés nem feltételes; generált pakli legfeljebb tartalék, ha a
    beszerzés nem lehetséges. A `Kártya` entitás ezt rögzíti.

20. **Mi a termék szava a bemondásra: „Kint vagyok" vagy „Ausz"?** A `Kint vagyok` glosszárium-node
    `Non-examples` szakasza. A narratíva mindkettőt adja, a change csak az egyiket használja,
    indoklás nélkül.

21. **Mi az „átlagos mobilkészülék"?** A `A gépi lépés válaszideje` minőségi jellemző `Environment`
    szakasza. Referenciakészülék és mérési mód nélkül az 1 másodperces küszöb nem ellenőrizhető
    reprodukálhatóan.

22. **A gépi ellenfél a rendszer határán kívül vagy belül van?** Az `actor` forma szerepet feltételez
    a modellezett rendszeren kívül. A `Gépi ellenfél` node-ot azért vettem fel szereplőként, mert a
    specifikáció saját viselkedési követelményeket és információs határt ír elő rá — de hogy ez
    valóban külső szereplő-e, vagy csak komponens, azt egyik forrás sem dönti el.

---

## Ütközések (1 nyitott, 8 feloldva)

1. **A bot nehézségi szintjei — narratíva kontra change.** A narratíva három szintet nevez meg:
   „ugyanaz a bot működjön oktató, könnyű és normál nehézségen" (ÁGENS, 13:12), és ez a mondat része
   annak a csomagnak, amelyre az EMBER 13:14-kor igent mondott. A `proposal.md` és a
   `computer-opponent` spec viszont csak kettőt ismer: oktató és normál. A „könnyű" szint eltűnt,
   nyom nélkül. A modellben a két, specifikációban rögzített szint szerepel.

   **Feloldva — 10. döntés:** két botszint van — oktató és normál. Az operátor a narratíva három
   szintje helyett a change kettejét erősítette meg, így a „könnyű” szint a specből és a modellből is
   kikerült; az előző menet ágensi javaslata (három szint) visszavonva.

2. **„11 összpont" kontra „11 biztos pont".** A `Győzelmi bemondás` követelmény törzse: „A rendszer
   SHALL 11 összpont elérésekor lehetővé tenni a bemondást." A hozzá tartozó `Korai bemondás`
   forgatókönyv: „11 biztos pont elérése előtt", és „mely pontok nem tekinthetők még megszerzettnek".
   A `design.md` 5. pontja épp ezt a különbséget teszi számítási kérdéssé. A követelmény és a saját
   forgatókönyve nem ugyanazt a küszöböt írja le.

   **Feloldva — 2. döntés:** a küszöb biztos pontot jelent; a követelmény törzse és a forgatókönyve azonos küszöböt ír.

3. **Pikktöbbségi holtverseny nem létezhet.** A `Klasszikus pontozás` követelmény: „Pontos
   holtverseny esetén a kártya- vagy pikktöbbségi pont nem SHALL kiosztásra kerülni", és a
   `Többségi holtverseny` forgatókönyv is mindkét kategóriát említi. A pakliban viszont 13 pikk van
   — páratlan szám —, és a leosztás végén az `Utolsó kör és maradék lapok` követelmény szerint minden
   lap valamelyik félhez kerül. Pikkben tehát döntetlen soha nem állhat elő; a szabálynak csak a
   kártyatöbbségre van értelme, ahol a 26–26 lehetséges. A modell ezt a `Többségi holtversenyért nem
   jár pont` szabály `Scope` szakaszában és a `Pikktöbbség` glosszárium-node-ban rögzíti.

   **Feloldva — 4. döntés:** a pikktöbbségi holtverseny rendelkezése törölve a követelményből, a forgatókönyvből és a modellből is.

4. **A `2+2` profil és a 11 pontos győzelem.** A klasszikus pontozás alappontjai pontosan 11-et
   adnak — ezért lett 11 a cél, ahogy a narratíva is mondja: „Így az alappontok összege 11, plusz a
   táblák" (ÁGENS, 13:14). A `2+2` profilban ez 12. A `casino-rule-variants` spec ennek ellenére azt
   állítja, hogy a profilban „minden más magyar játékszabály és pontkategória változatlan marad" —
   miközben a küszöb és az alappontösszeg viszonya éppen megváltozik.

   **Feloldva — 7. és 14. döntés:** a küszöb a `2+2` profilban is 11 pont, a klasszikus profil pedig tudatosan marad `3+1`.

5. **A 13-as korlát puhítása elveszett.** A narratívában: „A leírás szerint az összeg **általában**
   legfeljebb 13 lehet" (ÁGENS, 13:06). A `hungarian-casino-gameplay` spec ebből feltétel nélküli
   szabályt csinál, és külön forgatókönyvvel utasítja el a 13 feletti kombinációt. A hedge eltűnése
   sehol nincs megindokolva. A modell a specifikációt követi, de a `A kijátszott kézlapok összege
   legfeljebb 13` szabály `Inferred` sora jelzi az eltérést.

   **Feloldva — 11. döntés:** „a 13-as korlát szigorú, kivétel nélkül." — a hedge nem tér vissza.

6. **Az oktató bot magyarázata normál módban szabálytippet szivárogtat.** A korábbi `Segítségi
   szintek` követelmény szerint a normál mód „alaphelyzetben nem fedheti fel a lehetséges lépéseket".
   Az `Oktató ellenfél` követelmény szerint viszont az oktató szint minden végrehajtott lépését
   „közérthető szabálymagyarázattal" kíséri. A két követelmény ellentmondott egymásnak.

   **Feloldva — 12. döntés:** nem a bot szintjének korlátozásával, hanem a segítség-kapcsolóval:
   kikapcsolt segítségnél senki nem fed fel semmit, az oktató szint sem fűz magyarázatot a
   lépéséhez. A `Kapcsolható segítség` követelmény és az `Oktató ellenfél` követelmény ezért ugyanarra
   a kapcsolóra hivatkozik, és a szint választhatósága nem szűkül.

7. **Tábla utáni akciók: követelmény kontra feladatlista.** A `Tábla utáni kettős lehetőség`
   forgatókönyv egyetlen további akciót ír. A `tasks.md` 3.5 viszont kifejezetten „lerakás–lerakás,
   lerakás–ütés és kézhiány miatti megszakítás" eseteit kéri tesztelni, ami legalább két egymás
   utáni lerakást feltételez. A követelmény szövege ezt nem engedi meg egyértelműen.

   **Feloldva — 8. döntés:** a tábla utáni második akció lerakás és ütés is lehet, így a követelmény és a feladatlista egybeesik.

8. **A kártyacsomag licence: eldöntöttként előadva, feltételesen leírva.** A `proposal.md` kijelenti:
   „A kártyagrafikák szabadon felhasználható SVG-forrásból … kerülnek az alkalmazásba". A
   `design.md` 9. pontja ugyanezt feltételhez köti, és a narratíva a CC0 paklit nevezi „tisztább
   licencelési alternatívának" (ÁGENS, 13:06). A proposal állítása erősebb, mint amit a design
   igazolni tud.

   **Feloldva — 13. döntés:** kész CC0/közkincs pakli, nevesített forrásból, licencfájllal; a
   proposal, a design és a `Kártya` entitás ezen a ponton összehangolva.

9. **A „szabályprofil" fogalom szűkülése.** A narratívában a profil tág fogalom: „osztott lapok
   száma; figurák és ász értéke; … maximális összeg; … célpontszám" (ÁGENS, 13:06). A change-ben a
   magyar profil csak két pontsúlyt jelent. Ugyanaz a szó két különböző dolgot takar; a
   `Szabályprofil` glosszárium-node ezt kifejezetten rögzíti.

---

## Amit a gép döntött el

Az operátori döntések átvezetése után 74 node maradt `Decided-by: agent-decided` — a korábbi 99-ből
25 kapott emberi forrást. A megmaradt lényegesek:

- **Az egész hozzáférhetőségi réteg.** `Képernyőolvasót használó játékos` szereplő, `Kártyák szöveges
  azonosítása`, `Csökkentett mozgás tiszteletben tartása` user storyk, `Képernyőolvasós
  azonosíthatóság`, `Mozgáscsökkentési igény tiszteletben tartása`, `Használhatóság 320 CSS-pixel
  álló nézetben` minőségi jellemzők. Az ember csak annyit kért, hogy „telefonon játszható" legyen.
- **A gépi lépés 1 másodperces válaszideje** (`A gépi lépés válaszideje`) — küszöbérték emberi
  forrás nélkül, ráadásul meghatározatlan referenciakészülékkel.
- **A tisztességes bot információs határa** (`A gép nem használ rejtett információt`,
  `A gépi ellenfél döntési bemenete`, `Játékosnézet`) — a 9. döntés óta emberi forrása van: a gép nem
  számol lapot, csak az asztalt és a saját kezét látja.
- **A normál bot értékelési szempontjai** (`A normál szint értékelési szempontjai`) — a heurisztika
  tartalma, azaz a bot játékerejének tényleges meghatározása.
- **A verziózott helyi mentés egész sémakezelése** (`Helyi mentés`, `A helyi mentés állapotai`,
  `Nem biztonságosan betölthető mentés nem kerül alkalmazásra`, `Verziózott helyi adattár`).
  Az ember „helyi tárolást" hagyott jóvá, verziómigrációt és sémaellenőrzést nem.
- **A PWA-gyorsítótár stratégia és a frissítési útvonal** (`Alkalmazáshéj`,
  `Az alkalmazáshéj telepítési és offline állapotai`, `Alkalmazáshéj-gyorsítótár`).
- **A forrásfeltüntetés kötelezettsége és a „csak ismertető" címke** (`A szabályismertetők
  forrásainak feltüntetése`, `A játszható profilok és a csak ismertetők elkülönítése`). Jó döntések,
  de terméki elvárásként egyik emberi mondatból sem következnek.
- **A négy nemzetközi változat konkrét listája** (`Szabályváltozat-ismertető`,
  `Szabályváltozatok összehasonlítása`). A narratíva megemlíti őket, de nem mint kötelező
  termékterjedelmet.
- **Az egy akció = egy csere korlát** (`Egy akció pontosan egy cserét hajt végre`) — a 6. döntés
  megerősítette: egy akció pontosan egy asztali készletet visz el, így ez már emberi döntés.
- **A determinisztikus tesztelhetőség mint minőségi cél** (`A játékmag determinisztikus
  tesztelhetősége`) — a `design.md` saját célja.

---

## Nem levezethető

Amit a forma-regiszter nem tudott befogadni, és milyen forma kellett volna hozzá:

1. **Technológiai döntések.** `design.md` 1. pont: TypeScript, React, Vite, Vitest, Testing Library,
   Playwright, Workbox. Egyetlen forma sem tart architektúra-döntést indoklással és elvetett
   alternatívával. Kellett volna: `architecture-decision` (ADR) forma. Az `interface` forma csak a
   határok szerződését tartja, a választás okát nem. A modulhatárok (`domain`, `application`,
   `content`, `persistence`, `ui`, `tasks.md` 1.4) ugyanígy kimaradtak.

2. **Kockázatok és kompromisszumok.** `design.md` „Risks / Trade-offs": hét tétel, mindegyik
   kockázat–ellenintézkedés párként. Ezek egy részét szabályba vagy interfész-hibaágba tudtam
   tenni, de kockázatként — valószínűséggel, hatással, tulajdonossal — nem. Kellett volna: `risk`
   forma.

3. **Kizárások, nem-célok.** `design.md` „Non-Goals" és a `proposal.md` „Impact" utolsó pontja:
   nincs általános kártyajáték-motor, nincs szerveroldali játék, nincs multiplayer, nincs
   áruházi csomag, a bot nem keres teljes játékfát. A `goal` `Context` szakaszában és néhány
   szabályban szétszórva megjelennek, de önálló, hivatkozható hatókör-határként nem. Kellett volna:
   `constraint` vagy `scope-boundary` forma.

4. **Asset-eredet és licenc.** A 13. döntés lezárta a választást — nevesített, kész CC0/közkincs
   pakli —, de a forma továbbra is hiányzik. `design.md` 9. pont: a kártyacsomag forrása és licence. Ez build-idejű ellátásilánc-kötelezettség, nem
   futásidejű viselkedés; a `business-rule` formába erőltetni félrevezető lett volna. Kellett volna:
   `policy` vagy `asset-provenance` forma. Ezért maradt ki, és ezért került a nyitott kérdések közé.

5. **Az összehasonlító táblázat mint adat.** `casino-rule-variants`: öt változat nyolc jellemző
   mentén. A `Szabályváltozat-ismertető` entitás a szerkezetet leírja, de a tényleges összehasonlító
   mátrix — ami maga is ellenőrizendő tartalom — nem fér bele. Kellett volna: `decision-table` vagy
   `reference-data` forma.

6. **Invariánsok mint tulajdonságok.** `design.md` 11. pont hat invariánsa — „egy kártya sem vész el
   és nem duplikálódik", „a bot minden elérhető állapotban a `legalMoves` egyik elemét választja" —
   nem konkrét eset, hanem minden állapotra vonatkozó állítás. Az `example` forma Given/When/Then
   szerkezete ezt nem tartja; a `ex-54` node emiatt kissé kényszeredett. Kellett volna: `property`
   vagy `invariant` forma.

7. **Felületi elrendezés és interakciós minták.** `design.md` 10. pont: átlapolható kéz, tördelhető
   asztali rács, alsó biztonságos területhez igazított műveletsáv, drag-and-drop kiváltása
   érintéses kijelöléssel. Ebből a mérhető rész a minőségi jellemzőkbe került, a formaterv nem.
   Kellett volna: `ui-pattern` forma.

8. **A 44 lépéses feladatlista.** `tasks.md`. Ez végrehajtási terv, nem specifikációs tudás — a
   Kottában a `process/` oldalra tartozik, tasksként. A `spec/` alá szándékosan nem vittem át;
   forrásként több node `Derivation` szakaszában hivatkozom rá.
