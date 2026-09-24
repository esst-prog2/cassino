---
id: E-01m37bp1204qysd9mffrb67hm3
form: entity
title: Játékosnézet
used_by:
  - BR-01m37bp6m0s7c9vngc863gs9rx
  - UC-01m37bntkdk9kwxhacq25gf97m
interfaces:
  - IF-01m37bp954fwkjmtnk6vq1tca0
---
# Játékosnézet

## Meaning

A teljes játékállapot megszűrt, tisztességes vetülete, amelyet a gépi ellenfél döntési logikája kap. Nem tartalmazza az emberi kéz lapjait, a talon sorrendjét, sem a korábban látott lapok nyilvántartását: a gép nem számol lapot.

## Identity

A játékállapot és a nézőpont szerinti fél párosa azonosítja.

## Attributes

- A nézőpont szerinti fél saját kézlapjai.
- A nyilvános asztal aktuális állapota.
- A pontállás.
- A szabályprofil.

## Invariants

- Nem tartalmazhatja az ellenfél rejtett lapjait.
- Nem tartalmazhatja a még ki nem osztott lapok sorrendjét.
- Nem tartalmazhat lapmemóriát: a már elvitt vagy korábban látott lapok halmazát sem.
- Ugyanabból az állapotból előállítva mindig ugyanazt a nézetet adja.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 9. döntés
Decided-by: human
Quote: 9. döntés — „A gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja (oktató és normál szinten is).”
