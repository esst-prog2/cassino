---
id: EX-01m37bpnr4670j3vhq7qd4p3c4
form: example
title: Döntés előállítása
subjects:
  - BR-01m37bp6m0s7c9vngc863gs9rx
---
# Döntés előállítása

## Given

Fut egy leosztás, az emberi játékos keze rejtett, és van lap a talonban.

## When

A gépi ellenfél értékeli a lehetséges lépéseket.

## Then

A döntéshez átadott információ nem tartalmazza az ellenfél rejtett lapjait, a még ki nem osztott lapok sorrendjét, sem a korábban látott lapok nyilvántartását.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása / Döntés előállítása
Source: operátori döntés (2026-09-24) · 9. döntés
Decided-by: human
Quote: 9. döntés — „A gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja (oktató és normál szinten is).”
