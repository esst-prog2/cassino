# Spec Delta

## Purpose

Interaktív tanulási utat biztosít, amely a teljesen kezdő játékost rögzített példákból a segítséggel, majd segítség nélkül lejátszott Kaszinó-partikig vezeti.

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
A rendszer SHALL a gyakorlómódban kérésre megjelölni az összes szabályos kézlapválasztást, majd a kiválasztott kézlapokhoz tartozó szabályos asztali kombinációkat.

#### Scenario: Segítség kérése a kézhez
- **WHEN** a játékos a saját körében segítséget kér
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

### Requirement: Segítségi szintek
A rendszer SHALL külön gyakorló és normál módot biztosítani. A gyakorlómód SHALL proaktív szabályjelzéseket és opcionális lépésjavaslatot adni, míg a normál mód SHALL csak kérésre mutatni segítséget, és alaphelyzetben nem fedheti fel a lehetséges lépéseket. A magyarázó, oktató szintű gépi ellenfél csak gyakorlómódban SHALL választható lenni; normál módban a normál szintű gépi ellenfél játszik, hogy a bot magyarázata ne szivárogtasson szabálytippet.

#### Scenario: Gyakorlómód
- **WHEN** a játékos gyakorlómódban kerül új döntési helyzetbe
- **THEN** a rendszer jelzi a releváns szabályt, de a játékos helyett nem hajtja végre a lépést

#### Scenario: Normál mód
- **WHEN** a játékos normál módban kerül új döntési helyzetbe és nem kér segítséget
- **THEN** a rendszer nem emeli ki automatikusan a szabályos lépéseket

#### Scenario: Oktató bot csak gyakorlómódban
- **WHEN** a játékos normál módban indít játszmát
- **THEN** a rendszer a normál szintű gépi ellenfelet állítja be, és az oktató szintet nem kínálja fel

### Requirement: Tanulási előrehaladás
A rendszer SHALL helyben megőrizni a leckék teljesítését, az igénybe vett segítségeket és a befejezett gyakorlójátékok számát. A játékos SHALL képes lenni ezt az előrehaladást törölni.

#### Scenario: Visszatérés a tanuláshoz
- **WHEN** a játékos később ugyanazon az eszközön újra megnyitja az alkalmazást
- **THEN** a rendszer a korábban mentett tanulási előrehaladást jeleníti meg

#### Scenario: Előrehaladás törlése
- **WHEN** a játékos megerősíti a tanulási előrehaladás törlését
- **THEN** a rendszer eltávolítja a helyi tanulási adatokat anélkül, hogy az alkalmazás használhatatlanná válna

