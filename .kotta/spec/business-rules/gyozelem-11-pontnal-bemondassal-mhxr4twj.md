---
id: BR-01m37bp5e8ws0mrd2qmhxr4twj
form: business-rule
title: Győzelem 11 pontnál, bemondással
---
# Győzelem 11 pontnál, bemondással

## Rule

11 összpont elérésekor a játékos bemondhatja a „Kint vagyok"-ot, és a rendszer győztesként lezárja a játszmát, megmutatva a pontok eredetét. Segített módban a rendszer jelzi, amikor a bemondás szabályosan megtehető; a gépi ellenfél automatikusan bemond és lezár, amikor eléri a feltételt.

## Rationale

A bemondás játékosi művelet, nem automatikus lezárás: ez az, ami a magyar Kaszinót játék közben döntéssé teszi, és amit meg kell tanulni. A klasszikus profil alappontjainak összege 11, ezért a küszöb pontosan a teljes alappontkészletet jelenti.

## Scope

Az emberi játékosra és a gépi ellenfélre egyaránt. Nem mondja meg, mi történik, ha egy fél eléri a 11 pontot, de nem mond be.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Decided-by: agent-proposed-human-approved
Quote: "Győzelem 11 pontnál, „Ausz/Kint vagyok" szabállyal." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
Inferred: A követelmény „11 összpontot" ír, a hozzá tartozó forgatókönyv „11 biztos pontot" — ezt az ellentmondást nem oldottam fel, mert nincs forrás hozzá. Azt sem mondja ki forrás, jár-e következmény a hamis bemondásért, és hogy a be nem mondott 11 pont mit jelent.
