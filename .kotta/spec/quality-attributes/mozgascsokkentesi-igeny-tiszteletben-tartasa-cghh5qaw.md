---
id: QA-01m37bpat429kfw548cghh5qaw
form: quality-attribute
title: Mozgáscsökkentési igény tiszteletben tartása
---
# Mozgáscsökkentési igény tiszteletben tartása

## Source

Az operációs rendszer, amely a felhasználó nevében csökkentett mozgást kér.

## Stimulus

A `prefers-reduced-motion` jelzés aktív, miközben a játékállapot változik.

## Environment

Mobilböngésző, normál játék vagy lecke közben.

## Artifact

A kártyaanimációk és az állapotváltások megjelenítése.

## Response

Az alkalmazás a nem szükséges kártyaanimációkat kikapcsolja, vagy azonnali állapotváltásra cseréli.

## Measure

Nem szükséges kártyaanimáció a csökkentett mozgás kérése mellett: nincs. Az állapotváltás információtartalma változatlan.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Akadálymentes kártyaazonosítás
Decided-by: agent-decided
Quote: "az alkalmazás a nem szükséges kártyaanimációkat kikapcsolja vagy azonnali állapotváltásra cseréli" (change/specs/offline-mobile-pwa/spec.md, Csökkentett mozgás)
