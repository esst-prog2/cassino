---
id: BR-01m37bp5tv3natq83r12y3htem
form: business-rule
title: Aktív játszma pontozási profilja nem módosítható
---
# Aktív játszma pontozási profilja nem módosítható

## Rule

Aktív játszma pontozási profilja nem módosítható: a rendszer az aktív játszma szabályait változatlanul hagyja, és a választást csak új játszmára engedi alkalmazni.

## Rationale

A pontozás menet közbeni megváltoztatása visszamenőleg írná át a már megszerzett pontok értékét, és a játékos stratégiáját értelmetlenné tenné.

## Scope

A pontozási profil. Nem korlátozza a felület vagy a segítségi mód menet közbeni váltását.

## Derivation

Level: stated
Source: change/specs/casino-rule-variants/spec.md · Alternatív magyar pontozás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Decided-by: agent-decided
Quote: "Aktív játszma profilja nem módosítható." (change/design.md, 5. Azonnali és osztásvégi pontok külön számítása)
