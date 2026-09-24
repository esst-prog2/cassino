---
id: BR-01m37bp6t9x1z1gqqtt71h8rrk
form: business-rule
title: Az oktató szint reprodukálható prioritásokkal választ
---
# Az oktató szint reprodukálható prioritásokkal választ

## Rule

Az oktató szint egyszerű, reprodukálható prioritásokkal választ a szabályos lépések közül, és a végrehajtott lépést közérthető szabálymagyarázattal kíséri.

## Rationale

Ha a bot döntése stabil és egyszerű, a lépése elmagyarázható; egy heurisztikus pontszám eredménye nem az. Az oktató szint célja nem az erős játék, hanem a bemutatható játék.

## Scope

Az oktató nehézségi szint. A magyarázat tartalma: a kijátszott és elvitt lapok értékegyezése, valamint az esetleges pontszerző következmény.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Oktató ellenfél
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-decided
Quote: "Az oktató szint stabil prioritásokat használ, hogy lépései jól magyarázhatók legyenek." (change/design.md, 6. A bot csak szűrt, tisztességes nézetet kap)
