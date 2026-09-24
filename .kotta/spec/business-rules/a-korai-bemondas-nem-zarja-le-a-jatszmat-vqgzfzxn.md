---
id: BR-01m37bp5mghv1yx6cqvqgzfzxn
form: business-rule
title: A korai bemondás nem zárja le a játszmát
---
# A korai bemondás nem zárja le a játszmát

## Rule

Ha a játékos a feltétel teljesülése előtt próbál bemondani, a rendszer nem zárja le a játszmát, és elmagyarázza, mely pontok nem tekinthetők még megszerzettnek.

## Rationale

A korai bemondás a leggyakoribb kezdői hiba, mert a többségi pontok csak később válnak biztossá. A magyarázat ezért tanítási eszköz: a biztos, a várható és az osztásvégi pontok különbségét mutatja meg.

## Scope

Minden bemondási kísérlet az emberi játékostól. A gépi ellenfél csak a feltétel teljesülésekor mond be.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Decided-by: agent-decided
Quote: "a rendszer nem zárja le a játszmát és elmagyarázza, mely pontok nem tekinthetők még megszerzettnek" (change/specs/hungarian-casino-gameplay/spec.md, Korai bemondás)
