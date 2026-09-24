---
id: EX-01m37bpfd8cd1hrznmy8mamnyq
form: example
title: Új játszma alapállapota
subjects:
  - UC-01m37bnskyjqvkk707j0m543zw
---
# Új játszma alapállapota

## Given

Az alkalmazás betöltött, és nincs folytatandó aktív játszma.

## When

A játékos új magyar Kaszinó játszmát indít.

## Then

A rendszer megkeveri az 52 lapos paklit, három-három kézlapot oszt, négy nyílt lapot helyez az asztalra, és sorsolással kijelöli az első leosztás kezdő játékosát; osztói szerepet nem rendel egyik félhez sem.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Magyar Kaszinó játszma indítása / Új játszma alapállapota
Source: operátori döntés (2026-09-24) · 5. döntés
Decided-by: human
Quote: 5. döntés — „A következő leosztást az előző leosztás UTOLSÓ ÜTÉSÉT végrehajtó fél kezdi (ugyanaz az elv, mint az újraosztásnál és a maradéknál). Az első leosztás kezdőjét sorsolás dönti el. Osztóváltás nincs.”
