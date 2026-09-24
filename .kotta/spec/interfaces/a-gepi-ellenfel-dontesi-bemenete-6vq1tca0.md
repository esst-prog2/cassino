---
id: IF-01m37bp954fwkjmtnk6vq1tca0
form: interface
title: A gépi ellenfél döntési bemenete
---
# A gépi ellenfél döntési bemenete

## Purpose

A gépi ellenfél döntési bemenetének határa: a teljes játékállapotból tisztességes, megszűrt nézetet állít elő, és garantálja, hogy rejtett információ nem jut át rajta.

## Preconditions

- Érvényes játékállapot és a nézőpont szerinti fél megadva.

## Postconditions

- A visszaadott nézet a saját kézlapokat, a nyilvános asztalt, a korábban nyilvánossá vált lapokat, a pontállást és a szabályprofilt tartalmazza.
- A visszaadott nézet nem tartalmazza az ellenfél rejtett lapjait.
- A visszaadott nézet nem tartalmazza a még ki nem osztott lapok sorrendjét.

## Invariants

- A szűrés egyirányú: a nézetből nem állítható vissza a teljes állapot.
- A nyílt utolsó körben a másik kéz már nyilvános, ezért bekerülhet a nézetbe.

## Failures

- Ha a nézet előállítása nem tudja garantálni a szűrést, a gép nem kaphat bemenetet és nem léphet.
- Nyitott: azt egyik forrás sem mondja meg, mit jelent pontosan a „korábban nyilvánossá vált lapok" halmaza — az elvitt lapok memóriája beleszámít-e.

## Derivation

Level: partly-inferred
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-decided
Quote: "a döntéshez átadott információ nem tartalmazza az ellenfél rejtett lapjait vagy a még ki nem osztott lapok sorrendjét" (change/specs/computer-opponent/spec.md, Döntés előállítása)
Inferred: A „korábban nyilvánossá vált lapok" pontos halmaza nincs definiálva; ezt hibaágként nyitva hagytam.
