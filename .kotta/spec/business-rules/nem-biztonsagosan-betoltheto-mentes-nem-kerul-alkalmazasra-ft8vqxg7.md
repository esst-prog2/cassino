---
id: BR-01m37bp85zx8wbpkwdft8vqxg7
form: business-rule
title: Nem biztonságosan betölthető mentés nem kerül alkalmazásra
---
# Nem biztonságosan betölthető mentés nem kerül alkalmazásra

## Rule

Ha az alkalmazás olyan mentést talál, amelynek verzióját nem tudja biztonságosan betölteni, a hibás mentést nem alkalmazza, érthető tájékoztatást ad, és lehetővé teszi új játszma indítását.

## Rationale

A részlegesen betöltött állapot csendes szabálysértéshez és elvesztett lapokhoz vezetne. Jobb elölről kezdeni, mint hibás állapoton játszani.

## Scope

Minden helyi rekord betöltése: aktív játszma, beállítások, tanulási előrehaladás, statisztika.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/design.md · 8. Verziózott helyi mentés, szerver nélkül
Decided-by: agent-decided
Quote: "a hibás mentést nem alkalmazza, érthető tájékoztatást ad, és lehetővé teszi új játszma indítását" (change/specs/offline-mobile-pwa/spec.md, Nem kompatibilis mentés)
