---
id: US-01m37bnx9zxq2ytexaccdx3nv1
form: user-story
title: Csökkentett mozgás tiszteletben tartása
actor:
  - A-01m37bnrm3e0w8mxe1rpdbccwx
---
# Csökkentett mozgás tiszteletben tartása

## Story

Csökkentett mozgást kérő játékosként szeretném, hogy az alkalmazás a nem szükséges kártyaanimációkat kikapcsolja, hogy a játék ne okozzon kellemetlen mozgásérzetet.

## Value

A kártyamozgatás dekoratív; ha a rendszer figyelmen kívül hagyja az operációs rendszer beállítását, az érintett felhasználó számára a játék fizikailag kényelmetlen lesz.

## Notes

- Az alkalmazás a `prefers-reduced-motion` jelzést követi.
- A mozgás helyett azonnali állapotváltás történik.
- A mozgások egyébként is megszakíthatók.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Akadálymentes kártyaazonosítás
Source: change/design.md · 10. Hozzáférhető, állapotvezérelt mobilos interakció
Decided-by: agent-decided
Quote: "az alkalmazás a nem szükséges kártyaanimációkat kikapcsolja vagy azonnali állapotváltásra cseréli" (change/specs/offline-mobile-pwa/spec.md, Csökkentett mozgás)
