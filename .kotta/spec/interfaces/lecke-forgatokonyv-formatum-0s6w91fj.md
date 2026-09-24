---
id: IF-01m37bp9qq6h6fjgmz0s6w91fj
form: interface
title: Lecke-forgatókönyv formátum
---
# Lecke-forgatókönyv formátum

## Purpose

A leckék deklaratív, verziózott adatformátuma: kezdő játékállapot, tanítási cél, elfogadott lépések és magyarázó szövegkulcsok. A tutorial így nem tart fenn párhuzamos szabálykészletet.

## Preconditions

- A forgatókönyv verziója ismert.
- A hivatkozott kártyák és lépések a szabálymotor szerint értelmezhetők.

## Postconditions

- A forgatókönyv betöltve rögzített kezdő játékállapotot ad.
- Az elfogadott lépések halmaza a szabálymotor szerint szabályos lépések részhalmaza.
- A megjelenített szövegek szövegkulcson keresztül, a tartalmi rétegből jönnek.

## Invariants

- A szövegek a motor módosítása nélkül javíthatók vagy fordíthatók.
- Az első kiadás felületi nyelve magyar.
- A forgatókönyv nem tartalmaz olyan elfogadott lépést, amelyet a motor szabálytalannak minősít.

## Failures

- Érvénytelen kártyahivatkozás vagy szabálytalan elfogadott lépés: a forgatókönyv nem tölthető be.
- Nyitott: a leckék száma, sorrendje és feloldási feltétele nincs rögzítve egyik forrásban sem.

## Derivation

Level: partly-inferred
Source: change/design.md · 7. A tutorial rögzített forgatókönyveket és domain reason code-okat használ
Source: change/specs/guided-learning/spec.md · Vezetett kezdőlecke
Decided-by: agent-decided
Quote: "A leckék verziózott, deklaratív forgatókönyvekből állnak" (change/design.md, 7. A tutorial rögzített forgatókönyveket és domain reason code-okat használ)
Inferred: A lecke-sorrend hiányát hibaágként rögzítettem; a formátum mezői a designból származnak, követelmény nem írja elő őket.
