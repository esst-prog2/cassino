---
id: UC-01m37bnvvy5arerxaghpd6n53f
form: use-case
title: Helyi adatok törlése
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bnsddwz3m0b57100s031s
interfaces:
  - IF-01m37bp9b8vf7nfdpyyd2heg9y
---
# Helyi adatok törlése

## Intent

A játékos egy megerősített művelettel eltávolítja az alkalmazás minden helyi adatát.

## Preconditions

- Van helyben tárolt adat: aktív mentés, beállítások, tanulási előrehaladás vagy helyi eredmények.

## Main success scenario

1. A játékos a helyi adatok törlését választja.
2. A rendszer megerősítést kér.
3. A játékos megerősíti.
4. A rendszer eltávolítja az aktív mentést, a beállításokat, a tanulási előrehaladást és a helyi eredményeket.
5. Az alkalmazás használható marad.

## Alternatives

- 1a. A játékos csak a tanulási előrehaladást törli: a rendszer a helyi tanulási adatokat távolítja el, az alkalmazás használhatósága sértetlen marad.
- 1b. Hogy a részleges és a teljes törlés hogyan viszonyul egymáshoz, egyik forrás sem mondja meg. Nyitott kérdés.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/specs/guided-learning/spec.md · Tanulási előrehaladás
Decided-by: agent-decided
Quote: "a rendszer eltávolítja az aktív mentést, beállításokat, tanulási előrehaladást és helyi eredményeket" (change/specs/offline-mobile-pwa/spec.md, Minden helyi adat törlése)
Inferred: Két forrás két törlési műveletet ír le — egy csak tanulási és egy mindent törlőt —, de a viszonyukat egyik sem tisztázza; ezt alternatívaként és nyitott kérdésként rögzítettem.
