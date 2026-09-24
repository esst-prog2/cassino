---
id: BR-01m37bp2vs8vdrgmdbsrq1g8vx
form: business-rule
title: A kijátszott kézlapok összege legfeljebb 13
---
# A kijátszott kézlapok összege legfeljebb 13

## Rule

Egy akcióban egy, kettő vagy három kézlap játszható ki együtt, de az összértékük kivétel nélkül legfeljebb 13 lehet. A 13-nál nagyobb összegű kombináció akkor is elutasításra kerül, ha a kiválasztott asztali lapok összege ugyanannyi.

## Rationale

A 13-as korlát a magyar szabály feltétel nélküli felső határa, és egyben a keresési teret is korlátozza: pozitív kártyaértékekkel és háromlapos kézzel az asztali kombinációk keresése korán levágható. Kivétel nincs: a korlát kikényszerítése így egyetlen, tanítható mondat marad.

## Scope

Csak a kijátszott kézlapok oldalára vonatkozik, ott viszont kivétel nélkül. A király egymagában 13 értékű, tehát a korlát az egylapos ütést nem zárja ki.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/design.md · 3. A szabályos lépések generálása egyetlen központi szolgáltatás
Source: operátori döntés (2026-09-24) · 11. döntés
Decided-by: agent-proposed-human-approved
Quote: 11. döntés — „A kijátszott kézlapok összegére a 13-as korlát kivétel nélkül érvényes.”
