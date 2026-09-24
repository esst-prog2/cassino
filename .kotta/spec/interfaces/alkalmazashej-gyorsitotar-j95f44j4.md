---
id: IF-01m37bp9h5bpx8atyrj95f44j4
form: interface
title: Alkalmazáshéj-gyorsítótár
---
# Alkalmazáshéj-gyorsítótár

## Purpose

Az alkalmazáshéj és a hozzá tartozó tartalom előzetes gyorsítótárazása, hogy az első sikeres betöltés után minden funkció hálózat nélkül is működjön, és a közvetlen újranyitás offline is az alkalmazást adja.

## Preconditions

- Biztonságos környezet: HTTPS.
- Érvényes webalkalmazás-manifeszt és alkalmazásikonok.
- Production build; a fejlesztői szerver nem érvényes környezet.

## Postconditions

- Az alkalmazáshéj, a futtatókód, a magyar leckék, a szabályismertetők, a manifeszt, az ikonok és minden használt kártya-SVG előre gyorsítótárazva.
- Navigációs fallback biztosítja, hogy a közvetlen újranyitás offline is az alkalmazást adja.
- Aktiválás után a régi gyorsítótárak takarításra kerülnek.

## Invariants

- Futásidőben nincs hotlinkelés külső assetre.
- A gyorsítótár verziózott.
- Játék és tanulás közben nincs játékadatot vagy személyes adatot továbbító hálózati kérés.

## Failures

- Régi alkalmazásverzió marad a gyorsítótárban: a verziózott gyorsítótár és a takarítás ezt hivatott megelőzni; a rendszer frissítés-elérhető visszajelzést ad.
- Nyitott: azt egyik forrás sem mondja meg, mi történik egy futó játszmával a frissítés aktiválásakor.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Telepíthető PWA
Source: change/specs/offline-mobile-pwa/spec.md · Offline teljes funkcionalitás
Source: change/design.md · 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák
Decided-by: agent-decided
Quote: "Navigációs fallback biztosítja, hogy közvetlen újranyitás offline is az alkalmazást adja." (change/design.md, 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák)
Inferred: A frissítési útvonal hatását futó játszmára egyik forrás sem írja le.
