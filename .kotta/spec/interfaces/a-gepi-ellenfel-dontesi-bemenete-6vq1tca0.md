---
id: IF-01m37bp954fwkjmtnk6vq1tca0
form: interface
title: A gépi ellenfél döntési bemenete
---
# A gépi ellenfél döntési bemenete

## Purpose

A gépi ellenfél döntési bemenetének határa: a teljes játékállapotból tisztességes, megszűrt nézetet állít elő, és garantálja, hogy sem rejtett információ, sem lapmemória nem jut át rajta.

## Preconditions

- Érvényes játékállapot és a nézőpont szerinti fél megadva.

## Postconditions

- A visszaadott nézet a saját kézlapokat, a nyilvános asztal aktuális állapotát, a pontállást és a szabályprofilt tartalmazza.
- A visszaadott nézet nem tartalmazza az ellenfél rejtett lapjait.
- A visszaadott nézet nem tartalmazza a még ki nem osztott lapok sorrendjét.
- A visszaadott nézet nem tartalmaz lapmemóriát: sem a már elvitt, sem a korábban látott lapok nyilvántartását.

## Invariants

- A szűrés egyirányú: a nézetből nem állítható vissza a teljes állapot.
- A nyílt utolsó körben a másik kéz már nyilvános, ezért bekerülhet a nézetbe.

## Failures

- Ha a nézet előállítása nem tudja garantálni a szűrést, a gép nem kaphat bemenetet és nem léphet.
- Ha a nézet lapmemóriát tartalmazna, a szűrés hibás: a gép nem számol lapot.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 9. döntés
Decided-by: human
Quote: 9. döntés — „A gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja (oktató és normál szinten is).”
