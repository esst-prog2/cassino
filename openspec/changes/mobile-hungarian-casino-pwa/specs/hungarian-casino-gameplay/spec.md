# Spec Delta

## Purpose

Meghatározza a magyar, kétjátékos Kaszinó teljes és ellenőrizhető játékmenetét az osztástól az ütések és táblák kezelésén át a pontozásig és a győzelemig.

## ADDED Requirements

### Requirement: Magyar Kaszinó játszma indítása
A rendszer SHALL egy 52 lapos francia kártyapaklival, egy emberi játékossal és egy gépi ellenféllel indítani a játszmát. Az első körben mindkét fél három lapot, az asztal pedig négy nyílt lapot SHALL kapni. A játszma első leosztásának kezdő játékosát a rendszer sorsolással SHALL kijelölni, és a játszma során osztóváltás nem SHALL történni.

#### Scenario: Új játszma alapállapota
- **WHEN** a játékos új magyar Kaszinó játszmát indít
- **THEN** a rendszer megkeveri az 52 lapos paklit, három-három kézlapot oszt, négy nyílt lapot helyez az asztalra, és sorsolással kijelöli az első leosztás kezdő játékosát

#### Scenario: Az első leosztás kezdőjének sorsolása
- **WHEN** a rendszer a játszma első leosztásának kezdő játékosát jelöli ki
- **THEN** a kijelölés sorsolással történik, és a rendszer nem rendel osztói szerepet egyik félhez sem

#### Scenario: Minden lap egyedi helyen van
- **WHEN** a rendszer létrehozta a játszma alapállapotát
- **THEN** mind az 52 kártya pontosan egy helyen található a talonban, valamelyik kézben vagy az asztalon

### Requirement: Kártyaértékek
A rendszer SHALL az ászt 1, a számozott lapokat névértékük, a bubit 11, a dámát 12, a királyt pedig 13 értékűként kezelni minden ütésvizsgálatban.

#### Scenario: Figurás lap értékének használata
- **WHEN** a játékos egy bubit választ ki egy 5-ös és egy 6-os asztali kombináció elviteléhez
- **THEN** a rendszer 11=5+6 egyezésként szabályosnak ítéli az ütést

### Requirement: Szabályos ütés
A rendszer SHALL engedélyezni egy, kettő vagy három kézlap együttes kijátszását, ha összértékük kivétel nélkül legfeljebb 13, és pontosan megegyezik a kiválasztott egy vagy több asztali lap összértékével. Egy akció SHALL pontosan egy asztali készletet elvinni. Ugyanazt az asztali készletet más kézlap-részhalmazzal elvivő művelet a rendszer számára külön lépésnek SHALL számítani.

#### Scenario: Több kézlapos ütés
- **WHEN** a játékos kezében 3, 5 és 7, az asztalon pedig 8 és 4 van
- **THEN** a rendszer engedélyezi a 3+5 kézlapokkal a 8-as elvitelét, de egyidejűleg második, külön asztali készletet nem visz el

#### Scenario: Ugyanaz az asztali készlet két kézlap-részhalmazzal
- **WHEN** ugyanaz az asztali lapkészlet a játékos kezéből két különböző kézlap-részhalmazzal is elvihető
- **THEN** a rendszer a kettőt két külön szabályos lépésként ajánlja fel és értékeli

#### Scenario: Tizenháromnál nagyobb kombináció
- **WHEN** a kiválasztott kézlapok összege 13-nál nagyobb
- **THEN** a rendszer kivétel nélkül elutasítja az ütést akkor is, ha a kiválasztott asztali lapok összege ugyanannyi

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
A rendszer SHALL a kijátszott és az elvitt asztali lapokat az ütő fél gyűjtött lapjaihoz adni. Ha az ütés után az asztal üres, a rendszer SHALL táblát rögzíteni az ütő félnek. A tábla utáni közvetlen második akció SHALL ütés is lehet, nem csak lerakás, és ha ez az ütés ismét kiüríti az asztalt, a rendszer SHALL újabb táblát rögzíteni.

#### Scenario: Közönséges ütés
- **WHEN** egy szabályos ütés után marad legalább egy lap az asztalon
- **THEN** a kijátszott és kiválasztott lapok az ütő fél gyűjtött lapjaihoz kerülnek, tábla nélkül

#### Scenario: Tábla utáni kettős lehetőség
- **WHEN** egy játékos táblát csinál, és az ellenfél első következő akciója csak egy lap lerakása
- **THEN** az ellenfél, ha maradt kézlapja, közvetlenül még egy akciót kap, mielőtt a kör visszatérne a táblát készítő játékoshoz

#### Scenario: Tábla utáni azonnali ütés
- **WHEN** egy játékos táblát csinál, és az ellenfél következő akciója ütés
- **THEN** az ütés után a szokásos sorrendben a másik játékos következik

#### Scenario: Tábla utáni második akció ütéssel
- **WHEN** a tábla utáni első akció lerakás volt, és az ellenfél a közvetlen második akciójában szabályos ütést hajt végre
- **THEN** a rendszer elfogadja az ütést, és utána a kör a táblát készítő játékoshoz tér vissza

#### Scenario: Újabb tábla a második akcióban
- **WHEN** a tábla utáni közvetlen második akció olyan ütés, amely az asztalt ismét kiüríti
- **THEN** a rendszer újabb táblát rögzít az ütő félnek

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
A rendszer SHALL a klasszikus profilban 3 pontot adni a kártyatöbbségért, 1 pontot a pikktöbbségért, 2 pontot a káró 10-ért, 1 pontot a pikk 2-ért, 1-1 pontot minden ászért és 1 pontot minden tábláért. Pontos kártyatöbbségi holtverseny — 26–26 lap — esetén a kártyatöbbségi pont nem SHALL kiosztásra kerülni. Pikktöbbségi holtverseny a 13 pikk páratlan száma miatt nem állhat elő, ezért a rendszer nem SHALL rendelkezést fenntartani rá.

#### Scenario: Leosztás pontozása
- **WHEN** a leosztás véget ér a klasszikus pontozási profillal
- **THEN** a rendszer a gyűjtött lapokból és a rögzített táblákból kiszámítja és tételesen megjeleníti mindkét fél pontját

#### Scenario: Kártyatöbbségi holtverseny
- **WHEN** a két játékos 26–26 kártyát gyűjtött
- **THEN** a rendszer a kártyatöbbségi kategóriában egyik félnek sem ad pontot

#### Scenario: A pikktöbbség mindig eldől
- **WHEN** a leosztás véget ér és minden lap valamelyik félhez került
- **THEN** a pikktöbbségi pont mindig pontosan az egyik félhez kerül, mert a 13 pikk holtversenyt nem tesz lehetővé

### Requirement: A játszma több leosztásból áll
A rendszer SHALL a játszmát egymást követő leosztásokból felépíteni: a leosztások pontjai leosztásonként SHALL összeadódni, és a játszma akkor SHALL véget érni, amikor valamelyik fél eléri a 11 pontot. Ha a leosztás pontozása után egyik fél sem érte el a küszöböt, a rendszer SHALL új leosztást osztani, amelyet az előző leosztás utolsó ütését végrehajtó fél SHALL kezdeni.

#### Scenario: Leosztás vége a küszöb elérése nélkül
- **WHEN** egy leosztás pontozása lezárul, és egyik fél felhalmozott pontszáma sem éri el a 11-et
- **THEN** a rendszer új leosztást oszt, megtartja a felhalmozott játszmapontokat, és az előző leosztás utolsó ütését végrehajtó felet teszi sorra

#### Scenario: Pontok halmozódása leosztásokon át
- **WHEN** egy leosztás pontozása lezárul
- **THEN** a rendszer az adott leosztás pontjait hozzáadja mindkét fél korábbi játszmapontjaihoz, és a halmozott állást megjeleníti

### Requirement: Győzelmi bemondás
A rendszer SHALL 11 biztos pont elérésekor lehetővé tenni a „Kint vagyok” bemondást. Biztos pontnak az a pont SHALL számítani, amelyet a leosztás hátralévő részében már nem lehet elvenni. A többségi pontok a leosztás végén dőlnek el, ezért alaphelyzetben nem biztosak; kivételt csak az jelent, ha a már megszerzett lapok száma a többséget matematikailag eldöntötte. Segített módban a rendszer SHALL jelezni, amikor a bemondás szabályosan megtehető; a gépi ellenfél SHALL automatikusan bemondani és lezárni a játszmát, amikor eléri a feltételt. A bemondás elmulasztásáért és a hamis bemondásért a rendszer nem SHALL következményt alkalmazni: hamis bemondáskor csak elmagyarázza, miért nem szabályos.

#### Scenario: Szabályos bemondás
- **WHEN** az emberi játékos megszerezte a 11. biztos pontját és a „Kint vagyok” műveletet választja
- **THEN** a rendszer győztesként lezárja a játszmát és megmutatja a pontok eredetét

#### Scenario: Korai bemondás
- **WHEN** az emberi játékos 11 biztos pont elérése előtt próbál bemondani
- **THEN** a rendszer nem zárja le a játszmát, elmagyarázza, mely pontok nem tekinthetők még megszerzettnek, és semmilyen pont- vagy körvesztést nem alkalmaz

#### Scenario: Elmulasztott bemondás
- **WHEN** az emberi játékosnak megvan a 11 biztos pontja, de nem mond be
- **THEN** a játszma következmény nélkül folytatódik, és a bemondás továbbra is elérhető marad

#### Scenario: Többségi pont nem biztos a leosztás közben
- **WHEN** a játékos a kártya- vagy pikktöbbségből származó, még el nem dőlt pontot számítaná bele a bemondásába
- **THEN** a rendszer a többségi pontot nem tekinti biztosnak, amíg a többség matematikailag el nem dőlt vagy a leosztás le nem zárult
