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
- **WHEN** a gépi ellenfél oktató, könnyű vagy normál szinten értékeli a lehetséges lépéseket
- **THEN** a döntési bemenet csak az aktuális asztalt, a gép saját kezét, a pontállást és a szabályprofilt tartalmazza, a korábban látott lapok nyilvántartását nem

### Requirement: Nehézségi szintek
A rendszer SHALL három gépi nehézségi szintet biztosítani: oktató, könnyű és normál. Az oktató szint kizárólag gyakorlómódban SHALL választható lenni; normál játékmódban a normál szint SHALL játszani.

#### Scenario: Szintválasztás gyakorlómódban
- **WHEN** a játékos gyakorlómódban választ gépi ellenfelet
- **THEN** a rendszer az oktató, a könnyű és a normál szintet is felajánlja

#### Scenario: Normál mód gépi szintje
- **WHEN** a játékos normál játékmódban indít játszmát
- **THEN** a normál szintű gépi ellenfél játszik, és az oktató szint nem választható

### Requirement: Oktató ellenfél
Az oktató szint SHALL egyszerű, reprodukálható prioritásokkal választani a szabályos lépések közül, és a végrehajtott lépést közérthető szabálymagyarázattal kísérni. Mivel a magyarázat szabálytippet ad, az oktató szint csak gyakorlómódban SHALL elérhető lenni.

#### Scenario: Oktató lépés bemutatása
- **WHEN** az oktató ellenfél gyakorlómódban végrehajt egy ütést
- **THEN** a rendszer megmutatja a kijátszott és elvitt lapok értékegyezését, valamint az esetleges pontszerző következményt

### Requirement: Könnyű ellenfél
A könnyű szint SHALL a szabályos lépések közül a közvetlen pontszerzés és a tábla szempontját figyelembe venni, de az ellenfélnek hagyott következő helyzetet nem SHALL értékelni, így gyengébben, mégis szabályosan játszik, mint a normál szint. Magyarázatot nem SHALL fűzni a lépéseihez.

#### Scenario: Könnyű szint választása
- **WHEN** a játékos a könnyű szintű gépi ellenfelet választja, és a gép sorra kerül
- **THEN** a gép szabályos lépést hajt végre a közvetlen pontszerzés és a tábla szempontja alapján, magyarázat nélkül

### Requirement: Normál ellenfél
A normál szint SHALL a szabályos lépéseket legalább a közvetlen pontszerzés, a tábla, a megszerzett kártyák és pikkek száma, valamint az ellenfélnek hagyott következő helyzet alapján értékelni.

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

