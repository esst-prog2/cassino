---
id: E-01m37bnyxttk1rbdn7v4qddvqe
form: entity
title: Kéz
used_by:
  - BR-01m37bp38e92chkmebvmvp6w22
  - BR-01m37bp2vs8vdrgmdbsrq1g8vx
---
# Kéz

## Meaning

Az egy félnél lévő, legfeljebb három lap, amelyből a soron lévő fél ütést képez vagy lapot rak le.

## Identity

A tulajdonos fél azonosítja a leosztáson belül.

## Attributes

- A benne lévő lapok (legfeljebb három).
- Rejtett vagy nyílt: a nyílt utolsó körben mindkét kéz látható.

## Invariants

- Egy kézben legfeljebb három lap van.
- Egy akcióban a kézből legfeljebb három lap játszható ki együtt, összesen legfeljebb 13 értékben.
- Az emberi játékos rejtett kézlapjai nem kerülhetnek a gépi ellenfél döntési bemenetébe.
- Ha csak az egyik kéz ürül ki, nem történik osztás: a tulajdonosa vár a másik kéz kiürüléséig.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Decided-by: agent-proposed-human-approved
Quote: "3–3 kézlap, 4 nyitott asztali lap." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
