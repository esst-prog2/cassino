# Spec Delta

## Purpose

Meghatározza a magyar, kétjátékos Kaszinó teljes és ellenőrizhető játékmenetét az osztástól az ütések és táblák kezelésén át a pontozásig és a győzelemig.

## ADDED Requirements

### Requirement: Magyar Kaszinó játszma indítása
A rendszer SHALL egy 52 lapos francia kártyapaklival, egy emberi játékossal és egy gépi ellenféllel indítani a játszmát. Az első körben mindkét fél három lapot, az asztal pedig négy nyílt lapot SHALL kapni.

#### Scenario: Új játszma alapállapota
- **WHEN** a játékos új magyar Kaszinó játszmát indít
- **THEN** a rendszer megkeveri az 52 lapos paklit, három-három kézlapot oszt, négy nyílt lapot helyez az asztalra, és kijelöli a kezdő játékost

#### Scenario: Minden lap egyedi helyen van
- **WHEN** a rendszer létrehozta a játszma alapállapotát
- **THEN** mind az 52 kártya pontosan egy helyen található a talonban, valamelyik kézben vagy az asztalon

### Requirement: Kártyaértékek
A rendszer SHALL az ászt 1, a számozott lapokat névértékük, a bubit 11, a dámát 12, a királyt pedig 13 értékűként kezelni minden ütésvizsgálatban.

#### Scenario: Figurás lap értékének használata
- **WHEN** a játékos egy bubit választ ki egy 5-ös és egy 6-os asztali kombináció elviteléhez
- **THEN** a rendszer 11=5+6 egyezésként szabályosnak ítéli az ütést

### Requirement: Szabályos ütés
A rendszer SHALL engedélyezni egy, kettő vagy három kézlap együttes kijátszását, ha összértékük legfeljebb 13, és pontosan megegyezik a kiválasztott egy vagy több asztali lap összértékével. Egy akcióban pontosan egy ilyen cserét SHALL végrehajtani.

#### Scenario: Több kézlapos ütés
- **WHEN** a játékos kezében 3, 5 és 7, az asztalon pedig 8 és 4 van
- **THEN** a rendszer engedélyezi a 3+5 kézlapokkal a 8-as elvitelét, de egyidejűleg második, külön cserét nem hajt végre

#### Scenario: Tizenháromnál nagyobb kombináció
- **WHEN** a kiválasztott kézlapok összege 13-nál nagyobb
- **THEN** a rendszer elutasítja az ütést akkor is, ha a kiválasztott asztali lapok összege ugyanannyi

#### Scenario: Értékben nem egyező kombináció
- **WHEN** a kijátszott kézlapok összege nem egyezik meg a kiválasztott asztali lapok összegével
- **THEN** a rendszer változatlanul hagyja a játékállapotot és megadja az elutasítás szabályalapú okát

### Requirement: Kötelező ütés és laplerakás
A rendszer SHALL megkövetelni egy szabályos ütés végrehajtását, ha a soron lévő játékos kezéből bármilyen szabályos ütés képezhető. Ha nincs szabályos ütés, a játékos pontosan egy kézlapot SHALL nyíltan az asztalra helyezni.

#### Scenario: Ütés elérhető
- **WHEN** a soron lévő játékosnak legalább egy szabályos ütése van és lapot próbál ütés nélkül lerakni
- **THEN** a rendszer elutasítja a lerakást és jelzi, hogy ütés kötelező

#### Scenario: Nincs elérhető ütés
- **WHEN** a soron lévő játékos egyetlen szabályos ütést sem tud képezni
- **THEN** a rendszer engedélyezi egy kézlap nyílt lerakását az asztalra

### Requirement: Ütés eredménye és tábla
A rendszer SHALL a kijátszott és az elvitt asztali lapokat az ütő fél gyűjtött lapjaihoz adni. Ha az ütés után az asztal üres, a rendszer SHALL táblát rögzíteni az ütő félnek.

#### Scenario: Közönséges ütés
- **WHEN** egy szabályos ütés után marad legalább egy lap az asztalon
- **THEN** a kijátszott és kiválasztott lapok az ütő fél gyűjtött lapjaihoz kerülnek, tábla nélkül

#### Scenario: Tábla utáni kettős lehetőség
- **WHEN** egy játékos táblát csinál, és az ellenfél első következő akciója csak egy lap lerakása
- **THEN** az ellenfél, ha maradt kézlapja, közvetlenül még egy akciót kap, mielőtt a kör visszatérne a táblát készítő játékoshoz

#### Scenario: Tábla utáni azonnali ütés
- **WHEN** egy játékos táblát csinál, és az ellenfél következő akciója ütés
- **THEN** az ütés után a szokásos sorrendben a másik játékos következik

### Requirement: Kéz újratöltése és várakozás
A rendszer SHALL csak akkor osztani újabb legfeljebb három-három lapot a talonból, amikor mindkét játékos keze elfogyott. Ha csak az egyik kéz üres, annak tulajdonosa SHALL várni a másik kéz kiürüléséig. Az új körben az utolsó ütést végrehajtó fél SHALL kezdeni.

#### Scenario: Mindkét kéz elfogyott
- **WHEN** mindkét játékos kijátszotta a kezét és maradt lap a talonban
- **THEN** a rendszer mindkét félnek legfeljebb három lapot oszt és az utolsó ütést végrehajtó felet teszi sorra

#### Scenario: Csak az egyik kéz fogyott el
- **WHEN** az egyik játékosnak nincs lapja, de az ellenfélnek még van
- **THEN** a rendszer nem oszt új lapot és a maradék kéz játékát folytatja

### Requirement: Utolsó kör és maradék lapok
A rendszer SHALL nyílttá tenni mindkét fél utolsó kézlapjait, amikor a talon elfogyott. Az összes kézlap kijátszása után az asztalon maradt lapokat az utolsó ütést végrehajtó fél SHALL megkapni, és ez a maradékelvitel nem SHALL táblának számítani.

#### Scenario: Utolsó kör felfedése
- **WHEN** az utolsó lapokat kiosztották és a talon üres
- **THEN** a rendszer mindkét játékos fennmaradó kézlapjait láthatóvá teszi

#### Scenario: Maradék begyűjtése
- **WHEN** minden kézlap elfogyott és maradt lap az asztalon
- **THEN** a rendszer az asztali maradékot az utolsó ütést végrehajtó félhez adja tábla jóváírása nélkül

### Requirement: Klasszikus pontozás
A rendszer SHALL a klasszikus profilban 3 pontot adni a kártyatöbbségért, 1 pontot a pikktöbbségért, 2 pontot a káró 10-ért, 1 pontot a pikk 2-ért, 1-1 pontot minden ászért és 1 pontot minden tábláért. Pontos holtverseny esetén a kártya- vagy pikktöbbségi pont nem SHALL kiosztásra kerülni.

#### Scenario: Leosztás pontozása
- **WHEN** a leosztás véget ér a klasszikus pontozási profillal
- **THEN** a rendszer a gyűjtött lapokból és a rögzített táblákból kiszámítja és tételesen megjeleníti mindkét fél pontját

#### Scenario: Többségi holtverseny
- **WHEN** a két játékos azonos számú kártyát vagy pikket gyűjtött
- **THEN** a rendszer az adott többségi kategóriában egyik félnek sem ad pontot

### Requirement: Győzelmi bemondás
A rendszer SHALL 11 összpont elérésekor lehetővé tenni a „Kint vagyok” bemondást. Segített módban a rendszer SHALL jelezni, amikor a bemondás szabályosan megtehető; a gépi ellenfél SHALL automatikusan bemondani és lezárni a játszmát, amikor eléri a feltételt.

#### Scenario: Szabályos bemondás
- **WHEN** az emberi játékos biztosan megszerezte a 11. összpontját és a „Kint vagyok” műveletet választja
- **THEN** a rendszer győztesként lezárja a játszmát és megmutatja a pontok eredetét

#### Scenario: Korai bemondás
- **WHEN** az emberi játékos 11 biztos pont elérése előtt próbál bemondani
- **THEN** a rendszer nem zárja le a játszmát és elmagyarázza, mely pontok nem tekinthetők még megszerzettnek
