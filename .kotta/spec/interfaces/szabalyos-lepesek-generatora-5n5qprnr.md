---
id: IF-01m37bp8jc9f7jnxe45n5qprnr
form: interface
title: Szabályos lépések generátora
---
# Szabályos lépések generátora

## Purpose

Egyetlen központi szolgáltatás, amely az adott kör összes szabályos lépését előállítja: minden szabályos ütést, vagy — ha nincs ütés — az összes megengedett egylapos lerakást. Ugyanezt a kimenetet használja a felület, a gépi ellenfél és az oktató, hogy ne legyen három párhuzamos szabályértelmezés.

## Preconditions

- Egy konzisztens játékállapot nyilvános vetülete és az aktor megadva.
- Az aktor van soron.
- A kéz legfeljebb három lapos; minden kártyaérték pozitív.

## Postconditions

- Visszaadja az összes szabályos ütést: kézlap-részhalmaz és a vele azonos összértékű asztali lapkészlet párjaiként. Egy lépés pontosan egy asztali készletet visz el; ugyanaz az asztali készlet más kézlap-részhalmazzal külön lépés.
- Ha legalább egy szabályos ütés van, nem ad vissza lerakást.
- Ha egyetlen szabályos ütés sincs, visszaadja az összes megengedett egylapos lerakást.
- Minden visszaadott ütésben a kézlapok összege kivétel nélkül legfeljebb 13, és pontosan egyezik az asztali lapok összegével.

## Invariants

- A kimenet nem függ rejtett információtól: sem az ellenfél kezétől, sem a talon sorrendjétől.
- Ugyanarra az állapotra ugyanazt a lépéshalmazt adja.
- A kéz nem üres részhalmazai legfeljebb heten vannak, ezért a keresés korlátos.

## Failures

- Nem a soron lévő aktor: a hívás elutasítva.
- Inkonzisztens állapot — például a 52 lapos invariáns sérülése: a szolgáltatás nem ad vissza lépéseket, a hívó nem futtathat részleges állapotot.

## Derivation

Level: stated
Source: change/design.md · 3. A szabályos lépések generálása egyetlen központi szolgáltatás
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Source: operátori döntés (2026-09-24) · 6. döntés
Source: operátori döntés (2026-09-24) · 11. döntés
Decided-by: human
Quote: 6. döntés — „Egy akció pontosan egy asztali készletet visz el; ugyanaz a készlet más kézlappal külön lépésnek számít.”
Quote: 11. döntés — „A kijátszott kézlapok összegére a 13-as korlát kivétel nélkül érvényes.”
Inferred: A hibaágakat a designból és a szabálykövetelményekből állítottam össze; interfészhibákat egyik forrás sem sorol fel.
