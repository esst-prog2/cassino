---
id: UC-01m37bnv7xdhxfhz2peta3xzap
form: use-case
title: Szabályprofil kiválasztása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns6xjkkfsmydk7jaacxq
---
# Szabályprofil kiválasztása

## Intent

A játékos új játszma előtt kiválasztja, hogy a magyar 3+1 vagy a magyar 2+2 pontozási profil legyen érvényben.

## Preconditions

- Az alkalmazás betöltött.
- A választás új játszmára vonatkozik.

## Main success scenario

1. A játékos megnyitja a szabályprofil-választót.
2. A rendszer megmutatja az elérhető magyar profilokat és a klasszikustól eltérő pontértékeket.
3. A játékos kiválasztja a magyar 2+2 profilt.
4. A rendszer a következő játszmát a módosított többségi pontokkal indítja.

## Alternatives

- 3a. A játékos aktív játszma alatt váltana: a rendszer az aktív játszma szabályait változatlanul hagyja, és a választást csak új játszmára engedi alkalmazni.
- 1a. A felhasználónak nincs mentett beállítása: a magyar 3+1 az alapértelmezés.

## Derivation

Level: stated
Source: change/specs/casino-rule-variants/spec.md · Alternatív magyar pontozás
Source: change/specs/casino-rule-variants/spec.md · Klasszikus magyar profil az alapértelmezés
Decided-by: agent-proposed-human-approved
Quote: "Legyen ez az alapértelmezett pontozás, a 2 + 2 pedig választható magyar szabályprofil?" — "redben" (EMBER, 2026-09-23T13:17)
