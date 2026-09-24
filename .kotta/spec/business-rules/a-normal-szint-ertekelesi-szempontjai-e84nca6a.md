---
id: BR-01m37bp70t39tdx3qye84nca6a
form: business-rule
title: A normál szint értékelési szempontjai
---
# A normál szint értékelési szempontjai

## Rule

A normál szint a szabályos lépéseket legalább a közvetlen pontszerzés, a tábla, a megszerzett kártyák és pikkek száma, valamint az ellenfélnek hagyott következő helyzet alapján értékeli. Azonos értékelésű lépések közül változatosan választ, szabálytalan vagy rejtett információn alapuló lépés nélkül.

## Rationale

A magyar Kaszinóban a pont nem csak az ütés tényéből jön, hanem abból, milyen lapokat szerez a fél, és milyen asztalt hagy. Egy csak a pontlapokra néző bot kiszámíthatóan gyenge lenne.

## Scope

A normál nehézségi szint. A bot nem törekszik tökéletes, teljes játékfát kereső játékra.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Normál ellenfél
Source: change/design.md · Goals / Non-Goals
Decided-by: agent-decided
Quote: "A normál szint heurisztikus pontszámot számít a közvetlen pontlapokra, táblára, megszerzett lapokra és pikkekre" (change/design.md, 6. A bot csak szűrt, tisztességes nézetet kap)
