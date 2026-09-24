---
id: UC-01m37bntsnpsarfn6s66z4wqe5
form: use-case
title: Vezetett kezdőlecke elvégzése
actor:
  - A-01m37bnr77c393gh7ad8xmgk2z
goal:
  - G-01m37bnrt70jgjbngvzav16hv1
interfaces:
  - IF-01m37bp9qq6h6fjgmz0s6w91fj
---
# Vezetett kezdőlecke elvégzése

## Intent

A kezdő tanuló végigmegy a vezetett kezdőleckén, és előre meghatározott játékhelyzeteken keresztül megtanulja az alapfogalmakat.

## Preconditions

- Az alkalmazás betöltött.
- A tanuló elindítja a kezdőleckét.

## Main success scenario

1. A rendszer betölti a lecke rögzített kezdő játékállapotát és tanítási célját.
2. A rendszer fokozatosan vezeti végig a tanulót a kártyaértékeken, az egylapos és többlapos ütésen, a kötelező ütésen, a táblán, az újraosztáson, a pontozáson és a győzelmi bemondáson.
3. A tanuló helyesen végrehajtja a lecke minden kötelező lépését.
4. A rendszer teljesítettként jelöli a leckét.
5. A rendszer elérhetővé teszi a következő tanulási lépést.

## Alternatives

- 3a. A tanuló szabálytalan lépést választ: a rendszer az állapotot változatlanul hagyva megmutatja, melyik szabályba ütközött.
- 5a. A leckék sorrendjét és számát egyik forrás sem rögzíti. Nyitott kérdés.

## Derivation

Level: partly-inferred
Source: change/specs/guided-learning/spec.md · Vezetett kezdőlecke
Source: change/design.md · 7. A tutorial rögzített forgatókönyveket és domain reason code-okat használ
Decided-by: agent-proposed-human-approved
Quote: "Interaktív oktatás, nem csak szabálykönyv" (ÁGENS, 2026-09-23T13:06), a teljes MVP-lista jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
Inferred: Az 5a pontot azért vettem fel, mert a követelmény „a következő tanulási lépést" említi, de sem a leckék számát, sem a feloldási sorrendet nem adja meg egyik forrás sem.
