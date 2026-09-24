---
id: SM-01m37bp233j12dhbcx45gjedsr
form: state-machine
title: A helyi mentés állapotai
entity:
  - E-01m37bp0vb0f2p2xyfvafrftm8
---
# A helyi mentés állapotai

## Governed lifecycle

Egy helyi mentési rekord állapota a betöltéstől a törlésig.

## States

- `Nincs mentés`: a készüléken nincs ilyen rekord.
- `Mentve`: az alkalmazás automatikusan mentette az aktuális állapotot.
- `Ellenőrzés alatt`: induláskor sémaellenőrzés zajlik.
- `Betöltve`: a rekord konzisztens, az állapot visszaállt.
- `Nem alkalmazható`: a verzió nem tölthető be biztonságosan; a rendszer nem futtat részleges állapotot.
- `Törölve`: a játékos megerősített törlése után.

## Transitions

- `Nincs mentés` → `Mentve`: automatikus mentés az aktív játszmáról, beállításokról, tanulási előrehaladásról és helyi eredményekről.
- `Mentve` → `Ellenőrzés alatt`: az alkalmazás indulása.
- `Ellenőrzés alatt` → `Betöltve`: a séma ismert és ép.
- `Ellenőrzés alatt` → `Nem alkalmazható`: ismeretlen vagy sérült verzió; a rendszer érthető tájékoztatást ad, és új játszmát ajánl.
- `Betöltve` → `Mentve`: a játék folytatódik, az állapot újra mentésre kerül.
- bármely állapot → `Törölve`: a játékos megerősíti a helyi adatok törlését.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/design.md · 8. Verziózott helyi mentés, szerver nélkül
Decided-by: agent-decided
Quote: "az alkalmazás nem próbál részleges állapotot futtatni: félreteszi vagy eldobhatóként jelöli a mentést" (change/design.md, 8. Verziózott helyi mentés, szerver nélkül)
