---
id: UC-01m37bntd2dgrwn99hdjfesqv2
form: use-case
title: Leosztás lezárása és pontozása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8ytxw3xv45qxcr8wxmb
---
# Leosztás lezárása és pontozása

## Intent

A leosztás lezárul, és a rendszer tételesen kiszámítja és megmutatja mindkét fél pontját az érvényes pontozási profil szerint.

## Preconditions

- A talon kiürült, és mindkét játékos minden kézlapját kijátszotta.
- Az asztali maradék az utolsó ütést végrehajtó félhez került.

## Main success scenario

1. A rendszer megszámolja mindkét fél gyűjtött lapjait és a bennük lévő pontkategóriákat.
2. A rendszer a rögzített táblákat lapokként hozzáadja a pontokhoz.
3. A rendszer az érvényes profil szerint kiosztja a kártyatöbbségi és a pikktöbbségi pontot.
4. A rendszer tételesen megjeleníti a pontbontást.

## Alternatives

- 3a. A két fél azonos számú kártyát vagy pikket gyűjtött: az adott többségi kategóriában egyik fél sem kap pontot.
- 4a. Valamelyik fél elérte a 11 pontot: a győzelmi bemondás útja következik.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Source: change/specs/hungarian-casino-gameplay/spec.md · Utolsó kör és maradék lapok
Decided-by: agent-proposed-human-approved
Quote: "legtöbb kártya: 3 pont; legtöbb pikk: 1 pont; káró 10: 2 pont; pikk 2: 1 pont; ászok: egyenként 1 pont" (ÁGENS, 2026-09-23T13:14), jóváhagyva: "redben" (EMBER, 2026-09-23T13:17)
