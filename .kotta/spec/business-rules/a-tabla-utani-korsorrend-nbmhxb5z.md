---
id: BR-01m37bp3vaatdke8pvnbmhxb5z
form: business-rule
title: A tábla utáni körsorrend
---
# A tábla utáni körsorrend

## Rule

Ha egy játékos táblát csinál, és az ellenfél első következő akciója csak egy lap lerakása, akkor az ellenfél — ha maradt kézlapja — közvetlenül még egy akciót kap, mielőtt a kör visszatérne a táblát készítő játékoshoz. Ha az ellenfél következő akciója ütés, az ütés után a szokásos sorrendben a másik játékos következik.

## Rationale

Tábla után az ellenfél üres asztalra lép, ahol ütni definíció szerint nem tud; a második akció ezt a kényszerhelyzetet egyenlíti ki. Enélkül a tábla aránytalanul erős lenne.

## Scope

Csak közvetlenül a tábla utáni ellenfél-akcióra. Nem érvényes a leosztás végi maradékelvitelre, mert az nem tábla.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Source: change/design.md · 4. A magyar körsorrend explicit állapotgép
Decided-by: agent-decided
Quote: "az ellenfél, ha maradt kézlapja, közvetlenül még egy akciót kap" (change/specs/hungarian-casino-gameplay/spec.md, Tábla utáni kettős lehetőség)
Inferred: A szabály indoklása nincs leírva egyik forrásban sem; azt a játékhelyzetből vezettem le. Az sincs kimondva, hogy a második akció maga is lehet-e lerakás, és hogy a második akcióval kiürített asztal ad-e táblát — a tasks.md 3.5 lerakás–lerakás esetet feltételez, a követelmény szövege csak egy további akciót ír.
