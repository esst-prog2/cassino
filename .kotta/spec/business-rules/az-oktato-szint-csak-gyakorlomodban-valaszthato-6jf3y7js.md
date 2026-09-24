---
id: BR-01m39v8snyvndm074q6jf3y7js
form: business-rule
title: Az oktató szint csak gyakorlómódban választható
---
# Az oktató szint csak gyakorlómódban választható

## Rule

Az oktató szintű gépi ellenfél kizárólag gyakorlómódban választható. Normál játékmódban a normál szintű gépi ellenfél játszik, és az oktató szint nem kínálódik fel.

## Rationale

Az oktató szint minden lépéséhez szabálymagyarázatot ad. A normál mód épp azt méri, hogy a játékos segítség nélkül is tudja-e a szabályt; ha ott az oktató bot magyarázna, a mód alapkövetelménye sérülne. A két tengely — segítségi mód és nehézségi szint — így egyértelműen összekapcsolódik.

## Scope

A nehézségi szint választhatósága módonként. Gyakorlómódban mindhárom szint — oktató, könnyű, normál — választható; normál módban csak a normál szint játszik. A szintek belső logikáját nem érinti.

## Derivation

Level: stated
Source: operátori döntés (2026-09-24) · 12. döntés
Decided-by: agent-proposed-human-approved
Quote: 12. döntés — „Az oktató bot csak gyakorló módban választható; normál módban a normál bot játszik.”
