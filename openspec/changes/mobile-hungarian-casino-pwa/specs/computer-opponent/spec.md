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
A gépi ellenfél döntési logikája MUST csak a saját kézlapjait, a nyilvános asztalt, a korábban nyilvánossá vált lapokat, a pontállást és a szabályprofilt használni. Nem használhatja az emberi játékos rejtett kézlapjait vagy a talon sorrendjét.

#### Scenario: Döntés előállítása
- **WHEN** a gépi ellenfél értékeli a lehetséges lépéseket
- **THEN** a döntéshez átadott információ nem tartalmazza az ellenfél rejtett lapjait vagy a még ki nem osztott lapok sorrendjét

### Requirement: Oktató ellenfél
Az oktató szint SHALL egyszerű, reprodukálható prioritásokkal választani a szabályos lépések közül, és a végrehajtott lépést közérthető szabálymagyarázattal kísérni.

#### Scenario: Oktató lépés bemutatása
- **WHEN** az oktató ellenfél végrehajt egy ütést
- **THEN** a rendszer megmutatja a kijátszott és elvitt lapok értékegyezését, valamint az esetleges pontszerző következményt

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

