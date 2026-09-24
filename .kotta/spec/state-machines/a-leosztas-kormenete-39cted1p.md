---
id: SM-01m37bp1fefqmft38439cted1p
form: state-machine
title: A leosztás körmenete
entity:
  - E-01m37bnyb0643gykxtwj68ms8z
---
# A leosztás körmenete

## Governed lifecycle

Egy leosztás körmenete az osztástól a pontozásig. A magyar játékmenet nem egyszerű váltott kör, ezért a ritka körsorrendi szabályok itt, egy helyen jelennek meg, nem a felület feltételeiben szétszórva.

## States

- `Osztás`: három-három kézlap, az első leosztásban négy nyílt asztali lap.
- `Normál akció`: a soron lévő fél ütést vagy — ütés hiányában — lerakást hajt végre.
- `Tábla utáni akció`: a táblát követő ellenfél-akció, amelyhez tartozhat egy közvetlen második akció.
- `Várakozás`: az egyik kéz kiürült, a másiké nem; osztás nem történik.
- `Újraosztás`: mindkét kéz kiürült, és maradt lap a talonban.
- `Nyílt utolsó kör`: a talon kiürült, mindkét fél kézlapjai láthatók.
- `Maradék elvitele`: minden kézlap elfogyott, az asztali maradék az utolsó ütőé.
- `Pontozás`: a leosztás tételes pontszámítása.

## Transitions

- `Osztás` → `Normál akció`: a rendszer kijelöli a kezdő játékost.
- `Normál akció` → `Normál akció`: szabályos ütés vagy lerakás után a másik fél következik.
- `Normál akció` → `Tábla utáni akció`: az ütés után az asztal üresen maradt.
- `Tábla utáni akció` → `Tábla utáni akció`: az ellenfél első akciója csak lerakás volt, és maradt kézlapja: közvetlenül még egy akciót kap.
- `Tábla utáni akció` → `Normál akció`: az ellenfél akciója ütés volt, vagy elfogyott a közvetlen akciója.
- `Normál akció` → `Várakozás`: az egyik kéz kiürült, a másiké nem.
- `Várakozás` → `Újraosztás`: a másik kéz is kiürült, és maradt lap a talonban.
- `Újraosztás` → `Normál akció`: az utolsó ütést végrehajtó fél kezd.
- `Várakozás` → `Nyílt utolsó kör`: mindkét kéz kiürült, de a talon üres — az utolsó lapok kiosztása után a kezek nyílttá válnak.
- `Nyílt utolsó kör` → `Maradék elvitele`: minden kézlap elfogyott.
- `Maradék elvitele` → `Pontozás`: a maradék az utolsó ütőhöz került, tábla jóváírása nélkül.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Source: change/specs/hungarian-casino-gameplay/spec.md · Utolsó kör és maradék lapok
Source: change/design.md · 4. A magyar körsorrend explicit állapotgép
Decided-by: agent-decided
Quote: "A játékmenet nem egyszerű váltott körként készül." (change/design.md, 4. A magyar körsorrend explicit állapotgép)
Inferred: A `Tábla utáni akció` → `Tábla utáni akció` átmenet határa nem egyértelmű: a specifikáció egyetlen további akciót ír, a tasks.md 3.5 viszont lerakás–lerakás esetet is feltételez. Az itt leírt korlát a specifikáció szövegét követi. Azt sem mondja ki forrás, mi történik, ha a tábla utáni közvetlen akciók során ismét kiürül az asztal.
