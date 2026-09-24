---
id: BR-01m39v8sb5chcfg1cmz80er1s5
form: business-rule
title: A könnyű gépi szint
---
# A könnyű gépi szint

## Rule

A gépi ellenfélnek három nehézségi szintje van: oktató, könnyű és normál. A könnyű szint a szabályos lépéseket a közvetlen pontszerzés és a tábla szempontja alapján értékeli, az ellenfélnek hagyott következő helyzetet nem veszi figyelembe, és a lépéseihez nem fűz magyarázatot.

## Rationale

Az oktató és a normál szint között nagy az ugrás: az egyik magyaráz és kiszámítható, a másik teljes heurisztikát futtat. A könnyű szint az a köztes lépcső, ahol a játékos már magyarázat nélkül játszik, de még nem a legerősebb bot ellen.

## Scope

A gépi ellenfél nehézségi szintjei. A könnyű szint gyakorló és normál módban egyaránt választható. A szabályosságot és a tisztességes információs határt ugyanúgy betartja, mint a másik két szint, és lapot nem számol.

## Derivation

Level: stated
Source: narrative.md · ÁGENS, 2026-09-23T13:12 — „ugyanaz a bot működjön oktató, könnyű és normál nehézségen”
Source: operátori döntés (2026-09-24) · 10. döntés
Decided-by: agent-proposed-human-approved
Quote: 10. döntés — „Három botszint van: oktató, könnyű, normál. (A change ma csak kettőt ismer — a „könnyű” visszakerül.)”
