---
id: EX-01m37bpt8prtk14vp00ssmtv5k
form: example
title: Seedelt szimuláció reprodukálhatósága
subjects:
  - QA-01m37bpbdz31g4qkjbkebjpmp1
---
# Seedelt szimuláció reprodukálhatósága

## Given

A játékmag seedelt véletlenforrással fut, böngésző nélkül, egységteszt-környezetben.

## When

Ugyanazt a seedet és ugyanazt a parancssorozatot futtatják le újra több teljes játszmára.

## Then

Ugyanaz az állapotsorozat keletkezik: egyetlen lap sem vész el vagy duplikálódik, minden generált lépés szabályos, a bot minden választása szerepel a szabályos lépések között, és a pontbontás összege egyezik a profil szerinti eredménnyel.

## Derivation

Level: stated
Source: change/design.md · 11. Tesztstratégia szabályinvariánsokkal
Source: change/tasks.md · 3.9
Decided-by: agent-decided
Quote: "Adj invariáns- és szimulációs teszteket több teljes, seedelt játszmára" (change/tasks.md, 3.9)
