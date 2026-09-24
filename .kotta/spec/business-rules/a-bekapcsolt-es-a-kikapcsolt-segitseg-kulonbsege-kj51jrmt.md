---
id: BR-01m37bp7d8sbvqwah1kj51jrmt
form: business-rule
title: A bekapcsolt és a kikapcsolt segítség különbsége
---
# A bekapcsolt és a kikapcsolt segítség különbsége

## Rule

Bekapcsolt segítség mellett a rendszer megmutatja a soron lévő játékos szabályos lépéseit, és elmagyarázza, mit tehet: jelzi a releváns szabályt és az elérhető kombinációkat. Kikapcsolt segítség mellett a rendszer nem fed fel szabályos lépést és nem ad ilyen magyarázatot, sem kérés nélkül, sem a gépi ellenfél lépéseihez fűzve. A rendszer egyik állapotban sem hajtja végre a lépést a játékos helyett.

## Rationale

A tanulási út lépcsős: bekapcsolt segítséggel a szabályt tanulja a játékos, kikapcsolva pedig azt méri, hogy megtanulta-e. Ha kikapcsolt segítség mellett bármelyik felületi elem — akár a gépi ellenfél magyarázata — felfedné a lépéseket, a tanulás nem lenne ellenőrizhető.

## Scope

A segítség két állapotának felületi viselkedése. Azt, hogy a kapcsoló hol áll alapértelmezésben és mikor állítható át, `A segítség bármikor ki- és bekapcsolható` mondja ki. A gépi nehézségi szint választhatóságát a szabály nem korlátozza: kikapcsolt segítségnél az oktató szint sem fűz magyarázatot a lépéseihez.

## Derivation

Level: stated
Source: change/specs/guided-learning/spec.md · Kapcsolható segítség
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: human
Quote: 12. döntés — „az lenne a gyakorlás, hogy induláskor segít (látom az osztást és elmondja, mit tehetek), és kinyomhatom, ha már tudom a szabályokat”
