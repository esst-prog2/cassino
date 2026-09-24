---
id: BR-01m37bp6m0s7c9vngc863gs9rx
form: business-rule
title: A gép nem használ rejtett információt
---
# A gép nem használ rejtett információt

## Rule

A gépi ellenfél döntési logikája csak a saját kézlapjait, a nyilvános asztalt, a korábban nyilvánossá vált lapokat, a pontállást és a szabályprofilt használhatja. Nem használhatja az emberi játékos rejtett kézlapjait vagy a talon sorrendjét.

## Rationale

Egy ellenfél, amely belelát a játékos kezébe, nem tanít és nem is szórakoztat: a játékos érzi, hogy a döntései nem számítanak. A tisztességesség a bot bemenetének szűkítésével technikailag kikényszeríthető.

## Scope

A gépi döntési logika bemenete minden szinten. A megjelenítést nem érinti: a nyílt utolsó körben a kezek amúgy is nyilvánosak.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-decided
Quote: "A gépi ellenfél döntési logikája MUST csak a saját kézlapjait, a nyilvános asztalt ... használni." (change/specs/computer-opponent/spec.md, Rejtett információk tiszteletben tartása)
