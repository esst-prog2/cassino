---
id: QA-01m37bpb733d8c2t7txt39jg8q
form: quality-attribute
title: Az adatok az eszközön maradnak
---
# Az adatok az eszközön maradnak

## Source

A játékos, aki játszik vagy tanul a már betöltött alkalmazásban.

## Stimulus

A játékos játékot vagy leckét végez.

## Environment

Production build, telepített vagy böngészőben futó alkalmazás.

## Artifact

Az alkalmazás hálózati felülete és a helyi adattár.

## Response

A rendszernek nincs szüksége játékadatot vagy személyes adatot továbbító hálózati kérésre; a beállítások, az oktatási előrehaladás és a helyi eredmények a készüléken maradnak.

## Measure

Backend-, analitikai és külső assetkérés játék és tanulás közben: nulla, hálózati naplóteszttel igazolva. Felhasználói fiók: nincs.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Hálózati adatminimalizálás
Source: change/tasks.md · 8.3
Decided-by: agent-proposed-human-approved
Quote: "nincs online multiplayer és nem kell backend" (ÁGENS, 2026-09-23T13:14), jóváhagyva: "igen" (EMBER, 2026-09-23T13:14)
