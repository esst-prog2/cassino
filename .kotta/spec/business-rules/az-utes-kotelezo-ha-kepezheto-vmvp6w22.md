---
id: BR-01m37bp38e92chkmebvmvp6w22
form: business-rule
title: Az ütés kötelező, ha képezhető
---
# Az ütés kötelező, ha képezhető

## Rule

Ha a soron lévő játékos kezéből bármilyen szabályos ütés képezhető, akkor ütnie kell; lerakást ilyenkor a rendszer elutasít, és jelzi, hogy ütés kötelező.

## Rationale

A kötelező ütés a magyar változat lényegi eleme: e nélkül a játékos taktikailag kivárhatna, és a játék ritmusa megváltozna. Egyben tanítási pont is: a rendszer megmutathatja az elmulasztott ütést.

## Scope

Minden kör, mindkét fél. A gépi ellenfélre ugyanúgy vonatkozik: ha van ütése, nem próbálhat lerakni.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Source: change/specs/computer-opponent/spec.md · Mindig szabályos gépi lépés
Decided-by: agent-decided
Quote: "A rendszer SHALL megkövetelni egy szabályos ütés végrehajtását, ha a soron lévő játékos kezéből bármilyen szabályos ütés képezhető." (change/specs/hungarian-casino-gameplay/spec.md, Kötelező ütés és laplerakás)
