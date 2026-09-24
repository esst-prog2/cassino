---
id: BR-01m37bp6dvqmq6nx1nva409y01
form: business-rule
title: A gép csak a szabálymotor szerint szabályos lépést teszi meg
---
# A gép csak a szabálymotor szerint szabályos lépést teszi meg

## Rule

A gépi ellenfél kizárólag olyan műveletet hajthat végre, amelyet a közös szabálymotor az aktuális állapotban szabályosnak minősít. Ha van szabályos ütése, nem próbálhat lerakni; ha nincs, pontosan egy kézlapot helyez az asztalra.

## Rationale

A bot és a játékos ugyanazt a motort használja, ezért a bot nem lehet „kivétel" a szabályok alól. Ez egyben garantálja, hogy a tanuló a bot lépéseiből is helyes szabályt tanul.

## Scope

Minden gépi kör, minden nehézségi szinten.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Mindig szabályos gépi lépés
Decided-by: agent-proposed-human-approved
Quote: "az első kiadásban a játékos gépi ellenfél ellen játsszon" (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:14)
