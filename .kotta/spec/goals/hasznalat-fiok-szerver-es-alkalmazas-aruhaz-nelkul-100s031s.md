---
id: G-01m37bnsddwz3m0b57100s031s
form: goal
title: Használat fiók, szerver és alkalmazás-áruház nélkül
measured_by:
  - QA-01m37bpb733d8c2t7txt39jg8q
  - QA-01m37bpb0nd1amc9ws9x05yv83
  - EX-01m37bpt2a24rbfxjzz11xrfn9
---
# Használat fiók, szerver és alkalmazás-áruház nélkül

## Outcome

Az alkalmazás alacsony belépési küszöbbel használható: nincs regisztráció, fiók, szerver és alkalmazás-áruházi telepítés, a felhasználó adatai pedig a készülékén maradnak.

## Context

A proposal indoklása szerint egy telepíthető webalkalmazás úgy őrizheti és taníthatja ezt a játékot, hogy a használatot nem köti alkalmazás-áruházhoz vagy felhasználói fiókhoz. Ebből következik, hogy az első kiadásban nincs backend, hitelesítés, analitika és szinkronizáció.

## Baseline and target

Kiindulás: nincs alkalmazás; egy áruházi alternatíva telepítést és jellemzően fiókot kívánna.
Cél: az alkalmazás egy böngészőből megnyitva telepíthető, és játék vagy tanulás közben nem küld játék- vagy személyes adatot továbbító hálózati kérést. Használati vagy megtartási célszám nincs rögzítve.

## Derivation

Level: stated
Source: change/proposal.md · Why
Source: change/specs/offline-mobile-pwa/spec.md · Hálózati adatminimalizálás
Decided-by: agent-proposed-human-approved
Quote: "az első kiadás egyjátékos lesz, gépi ellenféllel; nincs online multiplayer és nem kell backend" (ÁGENS, 2026-09-23T13:14), jóváhagyva: "igen" (EMBER, 2026-09-23T13:14)
