---
id: EX-01m39v8tsrdvb87dhn48jc8avj
form: example
title: Leosztás vége a küszöb elérése nélkül
subjects:
  - BR-01m39v8cdn7jp5207ygxr28v1b
  - BR-01m37bp480e77b9zy2dann455g
---
# Leosztás vége a küszöb elérése nélkül

## Given

Fut egy játszma, és az első leosztás pontozása lezárult.

## When

Egyik fél halmozott pontszáma sem éri el a 11-et.

## Then

A rendszer új leosztást oszt, megtartja a felhalmozott játszmapontokat, és az előző leosztás utolsó ütését végrehajtó felet teszi sorra.

## Derivation

Level: stated
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 5. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 5. döntés — „A következő leosztást az előző leosztás UTOLSÓ ÜTÉSÉT végrehajtó fél kezdi (ugyanaz az elv, mint az újraosztásnál és a maradéknál). Az első leosztás kezdőjét sorsolás dönti el. Osztóváltás nincs.”
