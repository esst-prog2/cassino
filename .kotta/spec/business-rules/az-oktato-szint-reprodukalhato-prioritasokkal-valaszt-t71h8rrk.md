---
id: BR-01m37bp6t9x1z1gqqtt71h8rrk
form: business-rule
title: Az oktató szint reprodukálható prioritásokkal választ
---
# Az oktató szint reprodukálható prioritásokkal választ

## Rule

Az oktató szint egyszerű, reprodukálható prioritásokkal választ a szabályos lépések közül, és a végrehajtott lépést közérthető szabálymagyarázattal kíséri. Mivel a magyarázat szabálytippet ad, az oktató szint csak gyakorlómódban választható; a három szint közül a másik kettő — könnyű és normál — magyarázat nélkül játszik.

## Rationale

Ha a bot döntése stabil és egyszerű, a lépése elmagyarázható; egy heurisztikus pontszám eredménye nem az. Az oktató szint célja nem az erős játék, hanem a bemutatható játék.

## Scope

Az oktató nehézségi szint, kizárólag gyakorlómódban. A magyarázat tartalma: a kijátszott és elvitt lapok értékegyezése, valamint az esetleges pontszerző következmény.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Oktató ellenfél
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 10. döntés
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: agent-proposed-human-approved
Quote: 10. döntés — „Három botszint van: oktató, könnyű, normál. (A change ma csak kettőt ismer — a „könnyű” visszakerül.)”
Quote: 12. döntés — „Az oktató bot csak gyakorló módban választható; normál módban a normál bot játszik.”
