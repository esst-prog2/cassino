---
id: QA-01m37bpbdz31g4qkjbkebjpmp1
form: quality-attribute
title: A játékmag determinisztikus tesztelhetősége
---
# A játékmag determinisztikus tesztelhetősége

## Source

A fejlesztő vagy az automatizált tesztkészlet.

## Stimulus

Ugyanazt a seedelt véletlenforrást és ugyanazt a parancssorozatot futtatják le újra.

## Environment

Böngészőtől és megjelenítéstől független futtatás, egységteszt-környezetben.

## Artifact

A tiszta tartományi mag: keverés, szabálymotor, reducer, pontszámító és a bot döntési logikája.

## Response

Ugyanaz az állapotsorozat és ugyanazok a botlépések keletkeznek.

## Measure

Seedelt szimulációk ismételt futtatása azonos eredményt ad. A magban nincs böngésző- vagy React-API-hívás. Az invariánsok minden állapotban teljesülnek: egy lap sem vész el és nem duplikálódik, a generált lépések mind szabályosak, és a bot választása mindig a generált lépések egyike.

## Derivation

Level: stated
Source: change/design.md · 11. Tesztstratégia szabályinvariánsokkal
Source: change/design.md · Goals / Non-Goals
Decided-by: agent-decided
Quote: "A játékmag böngészőtől és megjelenítéstől függetlenül, determinisztikusan tesztelhető legyen." (change/design.md, Goals / Non-Goals)
