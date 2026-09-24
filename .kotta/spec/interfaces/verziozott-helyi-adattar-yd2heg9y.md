---
id: IF-01m37bp9b8vf7nfdpyyd2heg9y
form: interface
title: Verziózott helyi adattár
---
# Verziózott helyi adattár

## Purpose

Verziózott, szerver nélküli helyi adattár a böngésző helyi tárában: aktív játszma, szabálybeállítások, tanulási előrehaladás és összesített helyi eredmények külön rekordként.

## Preconditions

- Elérhető böngészőbeli helyi tár.
- A mentendő rekord sémája ismert, és van hozzá verziószám.

## Postconditions

- Írás: a rekord verziózott JSON-ként tárolódik, felülírva a korábbi azonos típusút.
- Olvasás sémaellenőrzéssel: ismert és ép rekord esetén visszaadja a tartalmat.
- Törlés: a megerősített művelet eltávolítja az aktív mentést, a beállításokat, a tanulási előrehaladást és a helyi eredményeket.

## Invariants

- Az adat nem hagyja el a készüléket.
- A rekordok egymástól függetlenül olvashatók és írhatók.
- Az állapot mérete kicsi, ezért a böngésző kulcs–érték tára elegendő.

## Failures

- Ismeretlen vagy sérült verzió: a rekordot nem alkalmazza, érthető tájékoztatást ad, és új játszmát tesz lehetővé.
- Nyitott: azt egyik forrás sem mondja meg, mi történik, ha a helyi tár nem elérhető vagy betelt — például privát böngészési módban.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/design.md · 8. Verziózott helyi mentés, szerver nélkül
Decided-by: agent-decided
Quote: "Az állapot mérete kicsi, ezért a `localStorage` elegendő" (change/design.md, 8. Verziózott helyi mentés, szerver nélkül)
Inferred: A tárhiány és a kvótahiba kezelése egyik forrásban sem szerepel; hibaágként nyitva hagytam.
