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

- Visszaadja az összes szabályos ütést: kézlap-részhalmaz és a vele azonos összértékű asztali lapkészlet párjaiként.
- Ha legalább egy szabályos ütés van, nem ad vissza lerakást.
- Ha egyetlen szabályos ütés sincs, visszaadja az összes megengedett egylapos lerakást.
- Minden visszaadott ütésben a kézlapok összege legfeljebb 13, és pontosan egyezik az asztali lapok összegével.

## Invariants

- A kimenet nem függ rejtett információtól: sem az ellenfél kezétől, sem a talon sorrendjétől.
- Ugyanarra az állapotra ugyanazt a lépéshalmazt adja.
- A kéz nem üres részhalmazai legfeljebb heten vannak, ezért a keresés korlátos.

## Failures

- Nem a soron lévő aktor: a hívás elutasítva.
- Inkonzisztens állapot — például a 52 lapos invariáns sérülése: a szolgáltatás nem ad vissza lépéseket, a hívó nem futtathat részleges állapotot.
- Nyitott: azt egyik forrás sem mondja meg, hogy ha ugyanaz az asztali lapkészlet több különböző kézlap-részhalmazzal is elvihető, ezek külön lépésnek számítanak-e.

## Derivation

Level: partly-inferred
Source: change/design.md · 3. A szabályos lépések generálása egyetlen központi szolgáltatás
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Decided-by: agent-decided
Quote: "A `legalMoves(publicState, actor)` állítja elő az adott kör összes szabályos ütését" (change/design.md, 3. A szabályos lépések generálása egyetlen központi szolgáltatás)
Inferred: A hibaágakat a designból és a szabálykövetelményekből állítottam össze; interfészhibákat egyik forrás sem sorol fel. A lépésazonosság kérdését nyitva hagytam.
