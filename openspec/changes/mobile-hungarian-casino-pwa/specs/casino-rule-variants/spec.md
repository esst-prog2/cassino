# Spec Delta

## Purpose

Lehetővé teszi a magyar pontozási változatok egyértelmű kiválasztását, valamint a magyar és a fontosabb nemzetközi Casino-szabályok hiteles, összehasonlítható megismerését.

## ADDED Requirements

### Requirement: Klasszikus magyar profil az alapértelmezés
A rendszer SHALL új telepítéskor a magyar `3+1` profilt kiválasztani, amely 3 pontot ad a kártyatöbbségért és 1 pontot a pikktöbbségért. Ebben a profilban az alappontok összege pontosan 11; a termék klasszikus profilja ezért marad `3+1`, tudatosan eltérve a magyar Wikipédia `3+2` leírásától, a `2+2` pedig a választható profil.

#### Scenario: Első indítás
- **WHEN** a felhasználónak nincs mentett szabályprofil-beállítása
- **THEN** az új játszma a magyar `3+1` profillal indul

#### Scenario: Tudatos eltérés a Wikipédia-leírástól
- **WHEN** a játékos a klasszikus magyar profil ismertetőjét nyitja meg
- **THEN** a rendszer jelzi, hogy a termék klasszikus profilja `3+1`, és ez tudatos eltérés a magyar Wikipédia `3+2` leírásától

### Requirement: Alternatív magyar pontozás
A rendszer SHALL választható magyar `2+2` profilt biztosítani, amely 2 pontot ad a kártyatöbbségért és 2 pontot a pikktöbbségért, miközben minden más magyar játékszabály és pontkategória változatlan marad. A győzelmi küszöb a `2+2` profilban is 11 pont SHALL maradni, noha ebben a profilban az alappontok összege 12.

#### Scenario: Alternatív profil kiválasztása
- **WHEN** a játékos új játszma előtt a magyar `2+2` profilt választja
- **THEN** a következő játszma a módosított többségi pontokkal indul

#### Scenario: Győzelmi küszöb a 2+2 profilban
- **WHEN** egy `2+2` profillal induló játszmában valamelyik fél eléri a 11 biztos pontot
- **THEN** a rendszer ugyanúgy lehetővé teszi a bemondást és a játszma lezárását, mint a `3+1` profilban

#### Scenario: Profilváltás folyamatban lévő játszma közben
- **WHEN** a játékos egy aktív játszma alatt másik pontozási profilt választana
- **THEN** a rendszer az aktív játszma szabályait változatlanul hagyja, és a választást csak új játszmára engedi alkalmazni

### Requirement: Szabályprofil láthatósága
A rendszer SHALL a játszma indítása előtt és az aktív játszmában is egyértelműen megjeleníteni az alkalmazott szabályprofil nevét és a klasszikustól eltérő pontértékeket.

#### Scenario: Aktív profil ellenőrzése
- **WHEN** a játékos megnyitja az aktív játszma szabályösszefoglalóját
- **THEN** a rendszer megmutatja, hogy `3+1` vagy `2+2` pontozás van érvényben

### Requirement: Nemzetközi változatok ismertetése
A rendszer SHALL legalább az angol–amerikai Casino, Royal Casino, Nordic Casino és Krypkasino változatokról strukturált ismertetőt biztosítani. Az összehasonlítás SHALL kitérni a játékosszámra, osztásra, lapértékekre, ütésre, építésre, táblára, pontozásra és győzelmi feltételre, amennyiben az adott változatban értelmezhetők.

#### Scenario: Magyar és Royal Casino összehasonlítása
- **WHEN** a játékos a magyar Kaszinót a Royal Casino változattal hasonlítja össze
- **THEN** a rendszer egymás mellett megmutatja legalább a kézméret, ászérték, több kézlapos ütés, építés és célpontszám eltéréseit

### Requirement: Játszhatóság egyértelmű jelölése
A rendszer MUST világosan megkülönböztetni a játszható magyar profilokat a csak tájékoztató jelleggel bemutatott nemzetközi változatoktól.

#### Scenario: Ismertetőből indított játék
- **WHEN** a játékos egy még nem játszható nemzetközi változat ismertetőjét nézi
- **THEN** a rendszer „csak ismertető” állapotot mutat, és nem indít magyar szabályokkal félrecímkézett játszmát

### Requirement: Források feltüntetése
A rendszer SHALL a szabályismertetők mellett megjeleníteni a felhasznált szabályforrások címét és elérhetőségét.

#### Scenario: Szabályforrás megtekintése
- **WHEN** a játékos megnyitja egy változat részletes ismertetőjét
- **THEN** a rendszer elérhetővé teszi az ismertető alapjául szolgáló forráshivatkozásokat

