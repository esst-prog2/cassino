---
id: BR-01m37bp6m0s7c9vngc863gs9rx
form: business-rule
title: A gép nem használ rejtett információt
---
# A gép nem használ rejtett információt

## Rule

A gépi ellenfél döntési logikája csak a saját kézlapjait, a nyilvános asztalt, a pontállást és a szabályprofilt használhatja. Nem használhatja az emberi játékos rejtett kézlapjait vagy a talon sorrendjét, és nem számol lapot: a korábban látott vagy elvitt lapok nyilvántartása egyik szinten sem kerülhet a döntési bemenetbe.

## Rationale

Egy ellenfél, amely belelát a játékos kezébe, nem tanít és nem is szórakoztat: a játékos érzi, hogy a döntései nem számítanak. A lapszámlálás ugyanezt a hatást kelti emberi arányokon túli memóriával, ezért a bot nem kap lapmemóriát. A tisztességesség a bot bemenetének szűkítésével technikailag kikényszeríthető.

## Scope

A gépi döntési logika bemenete oktató, könnyű és normál szinten egyaránt. A megjelenítést nem érinti: a nyílt utolsó körben a kezek amúgy is nyilvánosak.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Rejtett információk tiszteletben tartása
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 9. döntés
Decided-by: human
Quote: 9. döntés — „A gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja (oktató és normál szinten is).”
