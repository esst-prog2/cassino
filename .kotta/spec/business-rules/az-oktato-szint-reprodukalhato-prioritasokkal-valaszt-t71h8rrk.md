---
id: BR-01m37bp6t9x1z1gqqtt71h8rrk
form: business-rule
title: Az oktató szint reprodukálható prioritásokkal választ
---
# Az oktató szint reprodukálható prioritásokkal választ

## Rule

Az oktató szint egyszerű, reprodukálható prioritásokkal választ a szabályos lépések közül. A végrehajtott lépéshez akkor és csak akkor fűz közérthető szabálymagyarázatot, ha a segítség be van kapcsolva; kikapcsolt segítségnél az oktató szint is magyarázat nélkül játszik. A szint bármelyik játszmában választható.

## Rationale

Ha a bot döntése stabil és egyszerű, a lépése elmagyarázható; egy heurisztikus pontszám eredménye nem az. Az oktató szint célja nem az erős játék, hanem a bemutatható játék. A magyarázat megjelenése viszont a segítség-kapcsolóhoz tartozik, nem a bot szintjéhez: kikapcsolt segítségnél senki nem fed fel semmit.

## Scope

Az oktató nehézségi szint a két szint közül. A magyarázat tartalma bekapcsolt segítségnél: a kijátszott és elvitt lapok értékegyezése, valamint az esetleges pontszerző következmény.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Oktató ellenfél
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 10. döntés
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: human
Quote: 10. döntés — „botszintek: KETTŐ, nem három. Marad az oktató és a normál szint.”
Quote: 12. döntés — „az lenne a gyakorlás, hogy induláskor segít (látom az osztást és elmondja, mit tehetek), és kinyomhatom, ha már tudom a szabályokat”
