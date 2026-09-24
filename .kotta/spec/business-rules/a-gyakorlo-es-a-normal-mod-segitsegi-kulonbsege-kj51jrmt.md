---
id: BR-01m37bp7d8sbvqwah1kj51jrmt
form: business-rule
title: A gyakorló és a normál mód segítségi különbsége
---
# A gyakorló és a normál mód segítségi különbsége

## Rule

A gyakorlómód proaktív szabályjelzéseket és opcionális lépésjavaslatot ad; a normál mód csak kérésre mutat segítséget, és alaphelyzetben nem fedheti fel a lehetséges lépéseket. A rendszer egyik módban sem hajtja végre a lépést a játékos helyett.

## Rationale

A tanulási út lépcsős: a gyakorlómód a szabályt tanítja, a normál mód azt méri, hogy a játékos megtanulta-e. Ha a normál mód is felfedné a lépéseket, a tanulás nem lenne ellenőrizhető.

## Scope

A gyakorló és a normál játékmód. Nem szabályozza, hogy a gépi ellenfél melyik szintje tartozik melyik módhoz — ezt egyik forrás sem mondja meg.

## Derivation

Level: partly-inferred
Source: change/specs/guided-learning/spec.md · Segítségi szintek
Decided-by: agent-proposed-human-approved
Quote: "Gyakorlójáték gépi ellenféllel. Segítség nélküli normál játékmód." (ÁGENS, 2026-09-23T13:06), jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
Inferred: A segítségi módok (gyakorló, normál) és a bot nehézségi szintjei (oktató, normál) két külön tengely, amelyek összekapcsolása sehol nincs kimondva. Ráadásul az oktató bot minden lépéséhez magyarázatot ad, ami normál módban szabálytippet szivárogtatna.
