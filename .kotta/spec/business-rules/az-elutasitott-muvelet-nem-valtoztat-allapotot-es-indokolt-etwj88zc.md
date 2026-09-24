---
id: BR-01m37bp773cx7zn2d8etwj88zc
form: business-rule
title: Az elutasított művelet nem változtat állapotot és indokolt
---
# Az elutasított művelet nem változtat állapotot és indokolt

## Rule

Minden elutasított játékosi művelet a játékállapotot változatlanul hagyja, és a rendszer rövid, a konkrét állapotra vonatkozó, szabályalapú magyarázatot ad az elutasításról.

## Rationale

A hiba így nem büntetés, hanem tanítási alkalom; a változatlan állapot pedig azt is biztosítja, hogy betöltött vagy hibás kliensállapot se tudjon szabálytalan eseményt létrehozni.

## Scope

Minden játékosi parancs, bekapcsolt és kikapcsolt segítség mellett egyaránt. A magyarázat részletessége a segítség állásától függhet, de az elutasítás ténye és oka nem.

## Derivation

Level: stated
Source: change/specs/guided-learning/spec.md · Hibák tanító visszajelzése
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Decided-by: agent-proposed-human-approved
Quote: "hibás választásnál az érintett szabály bemutatása" (ÁGENS, 2026-09-23T13:06), jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
