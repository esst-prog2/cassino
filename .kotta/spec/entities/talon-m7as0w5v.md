---
id: E-01m37bnyqpzbph79c9m7as0w5v
form: entity
title: Talon
used_by:
  - BR-01m37bp41e4ajn4x08q30a46je
  - BR-01m37bp4eaa6snnda5m78y28wk
---
# Talon

## Meaning

A még ki nem osztott lapok rejtett sorrendű halmaza, amelyből az újraosztások történnek.

## Identity

Leosztásonként egy talon; a leosztás azonosítja.

## Attributes

- A benne maradt lapok és azok sorrendje.
- Kiürült-e.

## Invariants

- A talon sorrendje rejtett információ: a gépi ellenfél döntési bemenete nem tartalmazhatja.
- Újraosztás csak akkor történik belőle, ha mindkét kéz üres.
- Amikor a talon kiürül, a felek maradék kézlapjai nyílttá válnak.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Source: change/specs/hungarian-casino-gameplay/spec.md · Utolsó kör és maradék lapok
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Decided-by: agent-decided
Quote: "Nem használhatja az emberi játékos rejtett kézlapjait vagy a talon sorrendjét." (change/specs/computer-opponent/spec.md, Rejtett információk tiszteletben tartása)
