---
id: UC-01m37bntkdk9kwxhacq25gf97m
form: use-case
title: Gépi lépés kiválasztása
actor:
  - A-01m37bnrds153vnv2zke4axv26
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
  - IF-01m37bp954fwkjmtnk6vq1tca0
---
# Gépi lépés kiválasztása

## Intent

A gépi ellenfél a saját körében kiválaszt egy szabályos lépést a szabálymotor kimenetéből, tisztességes információk alapján, mobilon is gyorsan.

## Preconditions

- A gépi ellenfél van soron.
- A szabálymotor előállította az aktuális állapot szabályos lépéseit.

## Main success scenario

1. A rendszer előállít egy szűrt játékosnézetet, amelyből hiányzik az emberi kéz, a talon sorrendje és minden lapmemória.
2. A felület visszajelzi, hogy a gép gondolkodik.
3. A gép a szabályos lépéseket a szintjéhez — oktató, könnyű vagy normál — tartozó szempontok szerint értékeli.
4. A gép legfeljebb egy másodpercen belül kiválasztja a lépését, a felület blokkolása nélkül.
5. A rendszer végrehajtja a lépést.

## Alternatives

- 3a. Nincs szabályos ütés: a gép pontosan egy kézlapot helyez az asztalra.
- 4a. Több lépés azonos értékelést kap: a gép ezek közül változatosan választ, injektálható véletlenforrásból.
- 5a. Oktató szinten — amely csak gyakorlómódban választható — a rendszer a végrehajtott lépéshez közérthető szabálymagyarázatot mutat.
- 3b. Könnyű szinten a gép csak a közvetlen pontszerzést és a táblát értékeli, és nem magyaráz.
- 3c. Normál játékmódban mindig a normál szint játszik.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Mindig szabályos gépi lépés
Source: change/specs/computer-opponent/spec.md · Mobilon elfogadható válaszidő
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Source: operátori döntés (2026-09-24) · 9. döntés
Source: operátori döntés (2026-09-24) · 10. döntés
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: human
Quote: 9. döntés — „A gépi ellenfél nem számol lapot: csak az asztalt és a saját kezét látja (oktató és normál szinten is).”
Quote: 10. döntés — „Három botszint van: oktató, könnyű, normál. (A change ma csak kettőt ismer — a „könnyű” visszakerül.)”
Quote: 12. döntés — „Az oktató bot csak gyakorló módban választható; normál módban a normál bot játszik.”
