---
id: BR-01m37bp70t39tdx3qye84nca6a
form: business-rule
title: A normál szint értékelési szempontjai
---
# A normál szint értékelési szempontjai

## Rule

A normál szint a szabályos lépéseket legalább a közvetlen pontszerzés, a tábla, a megszerzett kártyák és pikkek száma, valamint az ellenfélnek hagyott következő helyzet alapján értékeli. Azonos értékelésű lépések közül változatosan választ, szabálytalan vagy rejtett információn alapuló lépés nélkül. A lépéseihez nem fűz magyarázatot.

## Rationale

A magyar Kaszinóban a pont nem csak az ütés tényéből jön, hanem abból, milyen lapokat szerez a fél, és milyen asztalt hagy. Egy csak a pontlapokra néző bot kiszámíthatóan gyenge lenne.

## Scope

A normál nehézségi szint a két szint közül; bármelyik játszmában választható, a segítség állásától függetlenül. A bot nem törekszik tökéletes, teljes játékfát kereső játékra, és lapot nem számol.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Normál ellenfél
Source: change/design.md · Goals / Non-Goals
Source: operátori döntés (2026-09-24) · 10. döntés
Decided-by: human
Quote: 10. döntés — „botszintek: KETTŐ, nem három. Marad az oktató és a normál szint.”
