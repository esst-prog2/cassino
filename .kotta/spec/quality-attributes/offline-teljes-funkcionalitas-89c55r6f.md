---
id: QA-01m37bpa5agx58fske89c55r6f
form: quality-attribute
title: Offline teljes funkcionalitás
---
# Offline teljes funkcionalitás

## Source

A felhasználó, aki hálózat nélkül nyitja meg az alkalmazást.

## Stimulus

Az első sikeres online betöltés után a felhasználó repülő üzemmódban újranyitja a telepített alkalmazást.

## Environment

Telepített PWA, mobilböngésző, nincs hálózat.

## Artifact

Az előre gyorsítótárazott alkalmazáshéj: futtatókód, magyar leckék, szabályismertetők, manifeszt, ikonok és minden használt kártya-SVG, navigációs fallbackkel.

## Response

Az alkalmazás elindul; új vagy mentett játszma indítható, a leckék és a szabályismertetők megnyithatók, a kártyagrafikák megjelennek, a helyi mentések elérhetők.

## Measure

Hálózati hiba: nincs. Elérhető funkciók hálózat nélkül: a magyar Kaszinó játék, a gépi ellenfél, a leckék, a szabályismertetők, a kártyagrafikák és a helyi mentések — vagyis a teljes funkcionalitás.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Offline teljes funkcionalitás
Decided-by: human
Quote: "szeretnék egy telefonon játszható webest (progresszívet)" (EMBER, 2026-09-23T13:03)
