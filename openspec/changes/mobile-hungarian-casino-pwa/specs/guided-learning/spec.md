# Spec Delta

## Purpose

Interaktív tanulási utat biztosít, amely a teljesen kezdő játékost rögzített példákból a bekapcsolt, majd a saját döntésből kikapcsolt segítséggel lejátszott Kaszinó-partikig vezeti.

## ADDED Requirements

### Requirement: Vezetett kezdőlecke
A rendszer SHALL rövid, interaktív leckékben bemutatni a kártyaértékeket, az egylapos és többlapos ütést, a kötelező ütést, a táblát, az újraosztást, a pontozást és a győzelmi bemondást.

#### Scenario: Első tanulási út
- **WHEN** egy új felhasználó elindítja a kezdőleckét
- **THEN** a rendszer előre meghatározott játékhelyzeteken keresztül, fokozatosan vezeti végig az alapfogalmakon

#### Scenario: Lecke sikeres befejezése
- **WHEN** a játékos egy lecke minden kötelező lépését helyesen végrehajtja
- **THEN** a rendszer teljesítettként jelöli a leckét és elérhetővé teszi a következő tanulási lépést

### Requirement: Szabályos lépések felfedezése
A rendszer SHALL bekapcsolt segítség mellett megjelölni az összes szabályos kézlapválasztást, majd a kiválasztott kézlapokhoz tartozó szabályos asztali kombinációkat.

#### Scenario: Szabályos lépések megjelölése
- **WHEN** a játékos bekapcsolt segítséggel a saját körébe kerül
- **THEN** a rendszer kiemeli azokat a kézlapokat vagy kézlap-kombinációkat, amelyekkel szabályos ütés hajtható végre, illetve ütés hiányában jelzi a lerakási lehetőséget

#### Scenario: Kombináció magyarázata
- **WHEN** a játékos kiválaszt egy felajánlott ütést
- **THEN** a rendszer a kártyaértékek összeadásával elmagyarázza, miért szabályos a kombináció

### Requirement: Hibák tanító visszajelzése
A rendszer SHALL minden elutasított játékosi művelethez rövid, a konkrét állapotra vonatkozó magyarázatot adni, miközben a játékállapot változatlan marad.

#### Scenario: Nem egyező összegek
- **WHEN** a játékos eltérő összegű kéz- és asztali lapokat próbál cserélni
- **THEN** a rendszer megmutatja mindkét kiválasztás összegét és jelzi, hogy azoknak egyezniük kell

#### Scenario: Kötelező ütés kihagyása
- **WHEN** a játékos lerakást választ, miközben van szabályos ütése
- **THEN** a rendszer jelzi a kötelező ütés szabályát és lehetőséget ad a szabályos kombinációk megtekintésére

### Requirement: Kapcsolható segítség
A rendszer SHALL a segítséget alapértelmezésben bekapcsolva indítani, és a játékos SHALL azt bármikor — játék közben is — ki- és visszakapcsolni. Bekapcsolt segítségnél a rendszer SHALL megmutatni a szabályos lépéseket és elmagyarázni, mit tehet a játékos; kikapcsolt segítségnél nem SHALL ilyet adni, és nem SHALL felfedni a lehetséges lépéseket. A segítség állapota MUST független lenni a gépi nehézségi szinttől, és a rendszer egyik állapotban sem SHALL a játékos helyett lépni.

#### Scenario: Bekapcsolt segítség
- **WHEN** a játékos bekapcsolt segítséggel kerül új döntési helyzetbe
- **THEN** a rendszer megmutatja a szabályos lépéseket, jelzi a releváns szabályt, de a játékos helyett nem hajtja végre a lépést

#### Scenario: Kikapcsolt segítség
- **WHEN** a játékos kikapcsolt segítséggel kerül új döntési helyzetbe
- **THEN** a rendszer nem emeli ki a szabályos lépéseket és nem magyarázza el, mit tehet a játékos

#### Scenario: A segítség kikapcsolása játék közben
- **WHEN** a játékos egy folyamatban lévő játszmában kikapcsolja a segítséget
- **THEN** a játszma megszakítás nélkül folytatódik, és a rendszer a következő döntési helyzettől kezdve nem fed fel szabályos lépést

#### Scenario: A segítség visszakapcsolása játék közben
- **WHEN** a játékos egy folyamatban lévő játszmában visszakapcsolja a segítséget
- **THEN** a rendszer a soron következő döntéstől kezdve újra megmutatja a szabályos lépéseket, a játszma állapotának változtatása nélkül

#### Scenario: A segítség független a gépi szinttől
- **WHEN** a játékos kikapcsolt segítséggel, oktató szintű gépi ellenfél ellen játszik
- **THEN** a rendszer sem a felületen, sem a gép lépéséhez fűzött magyarázatban nem fed fel szabályos lépést, és a szint választhatósága nem szűkül

### Requirement: Tanulási előrehaladás
A rendszer SHALL helyben megőrizni a leckék teljesítését, az igénybe vett segítségeket és a kikapcsolt segítséggel befejezett játszmák számát. A játékos SHALL képes lenni ezt az előrehaladást törölni.

#### Scenario: Visszatérés a tanuláshoz
- **WHEN** a játékos később ugyanazon az eszközön újra megnyitja az alkalmazást
- **THEN** a rendszer a korábban mentett tanulási előrehaladást jeleníti meg

#### Scenario: Előrehaladás törlése
- **WHEN** a játékos megerősíti a tanulási előrehaladás törlését
- **THEN** a rendszer eltávolítja a helyi tanulási adatokat anélkül, hogy az alkalmazás használhatatlanná válna

