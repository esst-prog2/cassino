---
id: UC-01m37bnvexcdzfe2c4qew7c4md
form: use-case
title: Szabályváltozatok összehasonlítása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns6xjkkfsmydk7jaacxq
---
# Szabályváltozatok összehasonlítása

## Intent

A játékos a magyar Kaszinót összeveti egy nemzetközi Casino-változattal, és látja a lényegi eltéréseket.

## Preconditions

- Az ismertetők elérhetők, offline is.

## Main success scenario

1. A játékos kiválaszt egy nemzetközi változatot: angol–amerikai Casino, Royal Casino, Nordic Casino vagy Krypkasino.
2. A rendszer egymás mellett mutatja a magyar és a választott változat jellemzőit: játékosszám, osztás, lapértékek, ütés, építés, tábla, pontozás, győzelmi feltétel.
3. A rendszer jelzi, hogy a nemzetközi változat csak ismertető, nem játszható.
4. A rendszer elérhetővé teszi az ismertető forráshivatkozásait.

## Alternatives

- 2a. Egy jellemző az adott változatban nem értelmezhető: a rendszer ezt jelzi az összehasonlításban.

## Derivation

Level: stated
Source: change/specs/casino-rule-variants/spec.md · Nemzetközi változatok ismertetése
Source: change/specs/casino-rule-variants/spec.md · Játszhatóság egyértelmű jelölése
Decided-by: agent-decided
Quote: "A Royal, Nordic és Krypkasino további, érdemben eltérő változatok." (ÁGENS, 2026-09-23T13:06)
