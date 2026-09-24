---
id: BR-01m37bp41e4ajn4x08q30a46je
form: business-rule
title: Újraosztás csak mindkét kéz kiürülése után
---
# Újraosztás csak mindkét kéz kiürülése után

## Rule

Újabb, legfeljebb három-három lap csak akkor osztható a talonból, ha mindkét játékos keze elfogyott. Ha csak az egyik kéz üres, annak tulajdonosa vár a másik kéz kiürüléséig.

## Rationale

A várakozás szabálya tartja szinkronban a két kezet, és megakadályozza, hogy az egyik fél több lapot kapjon a leosztásban, mint a másik.

## Scope

Minden újraosztás egy leosztáson belül, amíg a talonban van lap. A talon kiürülése után nincs újraosztás, hanem nyílt utolsó kör következik.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Decided-by: agent-decided
Quote: "Ha csak az egyik kéz üres, annak tulajdonosa SHALL várni a másik kéz kiürüléséig." (change/specs/hungarian-casino-gameplay/spec.md, Kéz újratöltése és várakozás)
