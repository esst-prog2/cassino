# Spec Delta

## Purpose

Olyan gépi ellenfelet biztosít, amely a magyar Kaszinó szabályait betartva, tisztességes információkból és telefonon is gyorsan hoz érthető döntéseket.

## ADDED Requirements

### Requirement: Mindig szabályos gépi lépés
A gépi ellenfél SHALL kizárólag a közös szabálymotor által az aktuális állapotban szabályosnak minősített műveletet végrehajtani.

#### Scenario: A gépnek van ütése
- **WHEN** a gépi ellenfél sorra kerül és legalább egy szabályos ütés elérhető
- **THEN** a gép a szabályos ütések egyikét választja, és nem próbál egyszerű laplerakást végrehajtani

#### Scenario: A gépnek nincs ütése
- **WHEN** a gépi ellenfél sorra kerül és nincs szabályos ütése
- **THEN** a gép pontosan egy kézlapot helyez az asztalra

### Requirement: Rejtett információk tiszteletben tartása
A gépi ellenfél döntési logikája MUST csak a saját kézlapjait, a nyilvános asztalt, a pontállást és a szabályprofilt használni. Nem használhatja az emberi játékos rejtett kézlapjait vagy a talon sorrendjét. A gép nem SHALL lapot számolni: a már elvitt vagy korábban látott lapok memóriája egyik nehézségi szinten sem kerülhet a döntési bemenetbe.

#### Scenario: Döntés előállítása
- **WHEN** a gépi ellenfél értékeli a lehetséges lépéseket
- **THEN** a döntéshez átadott információ nem tartalmazza az ellenfél rejtett lapjait vagy a még ki nem osztott lapok sorrendjét

#### Scenario: A gép nem számol lapot
- **WHEN** a gépi ellenfél oktató vagy normál szinten értékeli a lehetséges lépéseket
- **THEN** a döntési bemenet csak az aktuális asztalt, a gép saját kezét, a pontállást és a szabályprofilt tartalmazza, a korábban látott lapok nyilvántartását nem

### Requirement: Nehézségi szintek
A rendszer SHALL pontosan két gépi nehézségi szintet biztosítani: oktató és normál. Mindkét szint SHALL bármelyik játszmában választható lenni, és a választás MUST független lenni a segítség kapcsolójának állásától.

#### Scenario: Szintválasztás
- **WHEN** a játékos gépi ellenfelet választ egy új játszmához
- **THEN** a rendszer pontosan az oktató és a normál szintet ajánlja fel

#### Scenario: A szint és a segítség független
- **WHEN** a játékos játék közben ki- vagy bekapcsolja a segítséget
- **THEN** a gépi ellenfél nehézségi szintje változatlan marad, és a szint választhatósága sem szűkül

### Requirement: Oktató ellenfél
Az oktató szint SHALL egyszerű, reprodukálható prioritásokkal választani a szabályos lépések közül. A végrehajtott lépéshez akkor és csak akkor SHALL közérthető szabálymagyarázatot fűzni, ha a segítség be van kapcsolva; kikapcsolt segítségnél az oktató szint is magyarázat nélkül SHALL játszani.

#### Scenario: Oktató lépés bemutatása
- **WHEN** az oktató ellenfél bekapcsolt segítség mellett végrehajt egy ütést
- **THEN** a rendszer megmutatja a kijátszott és elvitt lapok értékegyezését, valamint az esetleges pontszerző következményt

#### Scenario: Oktató szint kikapcsolt segítséggel
- **WHEN** az oktató ellenfél kikapcsolt segítség mellett hajt végre egy lépést
- **THEN** a rendszer nem fűz szabálymagyarázatot a lépéshez, és nem fed fel szabályos lépést

### Requirement: Normál ellenfél
A normál szint SHALL a szabályos lépéseket legalább a közvetlen pontszerzés, a tábla, a megszerzett kártyák és pikkek száma, valamint az ellenfélnek hagyott következő helyzet alapján értékelni. A normál szint nem SHALL magyarázatot fűzni a lépéseihez.

#### Scenario: Pontszerző lap előnyben részesítése
- **WHEN** a gép azonos kockázatú ütések közül választhat, és csak az egyik szerez közvetlenül külön pontot érő lapot
- **THEN** a normál ellenfél a pontszerző ütést részesíti előnyben

#### Scenario: Nincs egyértelműen legjobb lépés
- **WHEN** több szabályos lépés azonos értékelést kap
- **THEN** a gép ezek közül változatosan választhat anélkül, hogy szabálytalan vagy rejtett információn alapuló lépést tenne

### Requirement: Mobilon elfogadható válaszidő
A gépi ellenfél SHALL a támogatott játékállapotokban legfeljebb egy másodpercen belül kiválasztani a lépését egy átlagos mobilkészüléken, a felület blokkolása nélkül.

#### Scenario: Gép gondolkodási ideje
- **WHEN** a gépi ellenfél sorra kerül
- **THEN** a felület visszajelzi, hogy a gép gondolkodik, és a szabályos lépés legfeljebb egy másodpercen belül megjelenik

