---
id: UC-01m37bnskyjqvkk707j0m543zw
form: use-case
title: Magyar Kaszinó játszma lejátszása gépi ellenfél ellen
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8rr2qwpzms0y6acsyhb
---
# Magyar Kaszinó játszma lejátszása gépi ellenfél ellen

## Intent

A játékos végigjátszik egy magyar Kaszinó játszmát a gépi ellenfél ellen: osztástól a leosztások pontozásán át a győzelmi bemondásig.

## Preconditions

- Az alkalmazás betöltött, és van érvényes pontozási profil (alapértelmezésben a magyar 3+1).
- Nincs olyan aktív játszma, amelyet a játékos folytatni akarna, vagy a játékos újat indít.

## Main success scenario

1. A játékos új magyar Kaszinó játszmát indít.
2. A rendszer megkeveri az 52 lapos francia paklit.
3. A rendszer három-három kézlapot oszt, és négy nyílt lapot helyez az asztalra.
4. A rendszer kijelöli a kezdő játékost.
5. A soron lévő fél szabályos műveletet hajt végre: ütést, vagy ütés hiányában laplerakást.
6. A 5. lépés ismétlődik, közben a rendszer kezeli az újraosztást, az egy üres kéz miatti várakozást, a tábla utáni körsorrendet és a nyílt utolsó kört.
7. A talon kifogyása és minden kézlap kijátszása után az asztali maradék az utolsó ütést végrehajtó félhez kerül.
8. A rendszer kiszámítja és tételesen megjeleníti a leosztás pontjait.
9. A 11 összpontot elérő fél bemondja a győzelmet, és a rendszer lezárja a játszmát.

## Alternatives

- 5a. A választott művelet szabálytalan: a rendszer elutasítja, az állapot változatlan marad, és a rendszer megadja az elutasítás szabályalapú okát.
- 9a. A gépi ellenfél éri el a feltételt: automatikusan bemond és lezárja a játszmát.
- 9b. Egyik fél sem ér el 11 pontot a leosztás végén: a folytatás módja egyik forrásban sincs leírva. Nyitott kérdés.
- 5b. A játékos elhagyja az alkalmazást: az aktív játszma mentésre kerül, és később folytatható.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Magyar Kaszinó játszma indítása
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/design.md · 4. A magyar körsorrend explicit állapotgép
Decided-by: agent-proposed-human-approved
Quote: "3–3 kézlap, 4 nyitott asztali lap. Bubi=11, dáma=12, király=13, ász=1. Nincs építés." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
Inferred: A 9b alternatívát nekem kellett felvennem: a specifikáció egy leosztás életútját és egy 11 pontos győzelmet ír le, de sehol nem mondja ki, hogy a játszma több leosztásból áll-e, és mi történik, ha egyik fél sem ér el 11 pontot. A design.md külön osztás- és játszmapontot említ, a spec-delta nem.
