---
id: BR-01m37bp2vs8vdrgmdbsrq1g8vx
form: business-rule
title: A kijátszott kézlapok összege legfeljebb 13
---
# A kijátszott kézlapok összege legfeljebb 13

## Rule

Egy akcióban egy, kettő vagy három kézlap játszható ki együtt, de az összértékük legfeljebb 13 lehet. A 13-nál nagyobb összegű kombináció akkor is elutasításra kerül, ha a kiválasztott asztali lapok összege ugyanannyi.

## Rationale

A 13-as korlát a magyar szabály felső határa, és egyben a keresési teret is korlátozza: pozitív kártyaértékekkel és háromlapos kézzel az asztali kombinációk keresése korán levágható.

## Scope

Csak a kijátszott kézlapok oldalára vonatkozik. A király egymagában 13 értékű, tehát a korlát az egylapos ütést nem zárja ki.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/design.md · 3. A szabályos lépések generálása egyetlen központi szolgáltatás
Decided-by: agent-proposed-human-approved
Quote: "A leírás szerint az összeg általában legfeljebb 13 lehet, a cél pedig 11 pont." (ÁGENS, 2026-09-23T13:06), a szabálylista jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
Inferred: A narratíva „általában" szóval hedgeli a korlátot, a specifikáció viszont feltétel nélküli szabállyá teszi. A feltétlen megfogalmazást követem, mert a change ez, de a puhítás elvesztése a forrásban nincs megindokolva.
