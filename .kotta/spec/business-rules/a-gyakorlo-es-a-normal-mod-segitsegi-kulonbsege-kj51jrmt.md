---
id: BR-01m37bp7d8sbvqwah1kj51jrmt
form: business-rule
title: A gyakorló és a normál mód segítségi különbsége
---
# A gyakorló és a normál mód segítségi különbsége

## Rule

A gyakorlómód proaktív szabályjelzéseket és opcionális lépésjavaslatot ad; a normál mód csak kérésre mutat segítséget, és alaphelyzetben nem fedheti fel a lehetséges lépéseket. A rendszer egyik módban sem hajtja végre a lépést a játékos helyett. A magyarázó, oktató szintű gépi ellenfél csak gyakorlómódban választható; normál módban a normál szint játszik.

## Rationale

A tanulási út lépcsős: a gyakorlómód a szabályt tanítja, a normál mód azt méri, hogy a játékos megtanulta-e. Ha a normál mód is felfedné a lépéseket, a tanulás nem lenne ellenőrizhető.

## Scope

A gyakorló és a normál játékmód, és a hozzájuk rendelhető gépi szintek: gyakorlómódban az oktató, a könnyű és a normál szint, normál módban csak a normál szint.

## Derivation

Level: stated
Source: change/specs/guided-learning/spec.md · Segítségi szintek
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: agent-proposed-human-approved
Quote: 12. döntés — „Az oktató bot csak gyakorló módban választható; normál módban a normál bot játszik.”
