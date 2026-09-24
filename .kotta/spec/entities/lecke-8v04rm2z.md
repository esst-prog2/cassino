---
id: E-01m37bp08temth4vg48v04rm2z
form: entity
title: Lecke
used_by:
  - UC-01m37bntsnpsarfn6s66z4wqe5
  - BR-01m37bp8c6narn29m5xaa6zvmj
interfaces:
  - IF-01m37bp9qq6h6fjgmz0s6w91fj
---
# Lecke

## Meaning

Egy rövid, interaktív tanulási egység rögzített kezdő játékállapottal, tanítási céllal, elfogadott lépésekkel és magyarázó szövegkulcsokkal.

## Identity

Verziózott forgatókönyv-azonosító.

## Attributes

- Kezdő játékállapot.
- Tanítási cél: kártyaértékek, egylapos ütés, többlapos ütés, kötelező ütés, tábla, újraosztás, pontozás, győzelmi bemondás.
- Elfogadott lépések.
- Magyarázó szövegkulcsok.

## Invariants

- A lecke minden hivatkozott kártyája és elfogadott lépése érvényes a szabálymotor szerint.
- A szövegek tartalmi rétegben maradnak, hogy a motor módosítása nélkül javíthatók legyenek.
- A leckék számát és sorrendjét egyik forrás sem rögzíti.

## Derivation

Level: partly-inferred
Source: change/specs/guided-learning/spec.md · Vezetett kezdőlecke
Source: change/design.md · 7. A tutorial rögzített forgatókönyveket és domain reason code-okat használ
Decided-by: agent-proposed-human-approved
Quote: "Vezetett kezdőlecke, segítséggel játszható gyakorlómód és segítség nélküli normál játékmód készül." (change/proposal.md, What Changes), az MVP-lista jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
Inferred: A lecke szerkezete a design.md forgatókönyv-leírásából származik; a lecketartalmak listája a követelményből, a sorrendjük viszont sehonnan.
