# Spec Delta

## Purpose

Telefonon kényelmesen használható, telepíthető és hálózat nélkül is teljes értékű játékélményt biztosít, miközben a játékos adatai az eszközén maradnak.

## ADDED Requirements

### Requirement: Mobilos játéktér
A rendszer SHALL álló és fekvő telefonos nézetben is használható, érintésre optimalizált játéktérrel rendelkezni. A kézlapok, asztali lapok, pontállás és elsődleges műveletek SHALL nagyítás és vízszintes oldalmozgatás nélkül elérhetők maradni.

#### Scenario: Keskeny álló nézet
- **WHEN** az alkalmazás 320 CSS-pixel széles álló nézetben fut
- **THEN** minden kártya azonosítható, az aktuális játékállapot olvasható, és a kötelező műveletek vízszintes oldalmozgatás nélkül végrehajthatók

#### Scenario: Érintéses kezelés
- **WHEN** a játékos érintőképernyővel választ lapokat és műveletet
- **THEN** a rendszer jól elkülönülő érintési célokat és egyértelmű kijelölési visszajelzést biztosít

### Requirement: Akadálymentes kártyaazonosítás
A rendszer SHALL minden kártyát szövegesen azonosíthatóvá tenni, és nem hagyatkozhat kizárólag színre a szín, kijelölés, szabályosság vagy pontérték kommunikálásakor.

#### Scenario: Képernyőolvasó használata
- **WHEN** a fókusz egy kártyára kerül képernyőolvasóval
- **THEN** a rendszer magyarul közli a lap színét, értékét és aktuális kijelölési állapotát

#### Scenario: Csökkentett mozgás
- **WHEN** az operációs rendszer csökkentett mozgást kér
- **THEN** az alkalmazás a nem szükséges kártyaanimációkat kikapcsolja vagy azonnali állapotváltásra cseréli

### Requirement: Telepíthető PWA
A rendszer SHALL érvényes webalkalmazás-manifesztet, alkalmazásikonokat, önálló megjelenítési módot és biztonságos környezetben regisztrált service workert biztosítani.

#### Scenario: Telepítési feltételek
- **WHEN** a felhasználó támogatott mobilböngészőben, HTTPS-en megnyitja az alkalmazást
- **THEN** a böngésző telepíthető webalkalmazásként ismeri fel azt

### Requirement: Offline teljes funkcionalitás
A rendszer SHALL az első sikeres betöltés után hálózat nélkül is elérhetővé tenni a magyar Kaszinó játékot, a gépi ellenfelet, a leckéket, a szabályismertetőket, a kártyagrafikákat és a helyi mentéseket.

#### Scenario: Offline újraindítás
- **WHEN** a felhasználó az első online betöltés után repülő üzemmódban újranyitja a telepített alkalmazást
- **THEN** új vagy mentett játszmát indíthat, tanulhat és megnyithatja a szabályismertetőket hálózati hiba nélkül

### Requirement: Helyi állapotmegőrzés
A rendszer SHALL verziózott helyi formátumban automatikusan menteni az aktív játszmát, a szabálybeállításokat, a tanulási előrehaladást és az összesített helyi eredményeket. A rendszer SHALL lehetőséget adni minden helyi adat törlésére.

#### Scenario: Félbehagyott játszma folytatása
- **WHEN** a böngésző vagy telepített alkalmazás egy mentett aktív játszmával indul újra
- **THEN** a játékos folytathatja a legutóbbi konzisztens játékállapotból

#### Scenario: Nem kompatibilis mentés
- **WHEN** az alkalmazás olyan mentést talál, amelynek verzióját nem tudja biztonságosan betölteni
- **THEN** a hibás mentést nem alkalmazza, érthető tájékoztatást ad, és lehetővé teszi új játszma indítását

#### Scenario: Minden helyi adat törlése
- **WHEN** a játékos megerősíti a helyi adatok törlését
- **THEN** a rendszer eltávolítja az aktív mentést, beállításokat, tanulási előrehaladást és helyi eredményeket

### Requirement: Hálózati adatminimalizálás
Az első kiadás MUST működni felhasználói fiók, backend, analitika és játékállapotot továbbító hálózati kérés nélkül. A harmadik féltől származó kártyagrafikákat SHALL az alkalmazás helyileg kiszolgálni.

#### Scenario: Játék közbeni hálózati forgalom
- **WHEN** a felhasználó a már betöltött alkalmazásban játszik vagy tanul
- **THEN** a rendszernek nincs szüksége játékadatot vagy személyes adatot továbbító hálózati kérésre

