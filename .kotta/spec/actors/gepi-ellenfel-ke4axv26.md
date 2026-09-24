---
id: A-01m37bnrds153vnv2zke4axv26
form: actor
title: Gépi ellenfél
---
# Gépi ellenfél

## Role

A játszma másik résztvevője: az alkalmazásba épített gépi ellenfél. A modellben azért szerepel szereplőként, mert saját köre van, saját döntést hoz, és a specifikáció kifejezetten korlátozza, milyen információt kaphat — nem a teljes játékállapotot, hanem egy megszűrt játékosnézetet.

## Goals

- A saját körében szabályos lépést választani.
- Oktató szinten közérthetően megmagyarázható lépést tenni.
- Normál szinten a pontszerzés, a tábla, a megszerzett lapok és a hagyott helyzet alapján jó lépést választani.

## Responsibilities

- Csak a szabálymotor által előállított szabályos lépések közül választ.
- Nem használja az emberi játékos rejtett lapjait és a talon sorrendjét.
- Eléri a győzelmi feltételt, automatikusan bemond és lezárja a játszmát.

## Derivation

Level: partly-inferred
Source: change/specs/computer-opponent/spec.md · Mindig szabályos gépi lépés
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-proposed-human-approved
Quote: "Megfelel, hogy az első kiadás csak gépi ellenfelet tartalmazzon, valódi játékosok közötti multiplayer nélkül?" — "igen" (EMBER, 2026-09-23T13:14)
Inferred: A gépi ellenfél az alkalmazás része, nem külső rendszer. Szereplőként azért modellezem, mert a specifikáció külön viselkedési követelményeket és információs határt ír elő rá; egyik forrás sem mondja ki, hogy a rendszer határán kívül vagy belül van.
