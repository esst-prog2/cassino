---
id: QA-01m37bp9yv207gb2w51mf86ym1
form: quality-attribute
title: A gépi lépés válaszideje
---
# A gépi lépés válaszideje

## Source

A gépi ellenfél döntési logikája, amikor sorra kerül.

## Stimulus

A gépi ellenfél kört kap egy támogatott játékállapotban.

## Environment

Átlagos mobilkészülék, normál játék közben, a telepített vagy böngészőben futó alkalmazásban. Azt, hogy mi számít átlagos mobilkészüléknek, egyik forrás sem határozza meg.

## Artifact

A szabályos lépések generátora és a bot heurisztikája, a felület fő szálán, Web Worker nélkül.

## Response

A felület visszajelzi, hogy a gép gondolkodik, majd megjelenik a kiválasztott szabályos lépés. A felület közben nem blokkol.

## Measure

A lépés kiválasztása legfeljebb 1 másodperc. A felület blokkolása: nincs.

## Derivation

Level: partly-inferred
Source: change/specs/computer-opponent/spec.md · Mobilon elfogadható válaszidő
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-decided
Quote: "legfeljebb egy másodpercen belül kiválasztani a lépését egy átlagos mobilkészüléken" (change/specs/computer-opponent/spec.md, Mobilon elfogadható válaszidő)
Inferred: A referenciakészülék és a mérés módja nincs megadva, ezért a küszöb jelenleg nem ellenőrizhető reprodukálhatóan.
