---
id: UC-01m37bnv02whfa3gkb24qvsmg9
form: use-case
title: Segítség kérése a saját körben
actor:
  - A-01m37bnr77c393gh7ad8xmgk2z
goal:
  - G-01m37bnrt70jgjbngvzav16hv1
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
---
# Segítség kérése a saját körben

## Intent

A játékos a saját körében segítséget kér, és a rendszer a szabálymotor kimenetéből megmutatja, mely lépések szabályosak, majd megmagyarázza, miért.

## Preconditions

- A játékos van soron.
- A segítség be van kapcsolva, vagy a játékos bekapcsolja.

## Main success scenario

1. A játékos segítséget kér.
2. A rendszer kiemeli azokat a kézlapokat vagy kézlap-kombinációkat, amelyekkel szabályos ütés hajtható végre.
3. A játékos kiválaszt egy kézlap-kombinációt.
4. A rendszer megjelöli a hozzá tartozó szabályos asztali kombinációkat.
5. A rendszer a kártyaértékek összeadásával elmagyarázza, miért szabályos a kiválasztott ütés.

## Alternatives

- 2a. Nincs szabályos ütés: a rendszer a lerakási lehetőséget jelzi.
- 1a. Kikapcsolt segítségnél a rendszer nem emeli ki a lehetséges lépéseket; a játékos a kapcsolóval bármikor visszakapcsolhatja a segítséget.

## Derivation

Level: stated
Source: change/specs/guided-learning/spec.md · Szabályos lépések felfedezése
Source: change/specs/guided-learning/spec.md · Kapcsolható segítség
Decided-by: agent-proposed-human-approved
Quote: "kijátszható kombinációk kiemelése; „miért szabályos?" magyarázat" (ÁGENS, 2026-09-23T13:06), jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
