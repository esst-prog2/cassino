---
id: SM-01m37bp1w1fvyjw9t4qeb0r85k
form: state-machine
title: A lecke állapotai
entity:
  - E-01m37bp08temth4vg48v04rm2z
---
# A lecke állapotai

## Governed lifecycle

Egy lecke állapota a tanuló szempontjából.

## States

- `Zárolt`: a lecke még nem érhető el, mert az előző tanulási lépés nincs teljesítve.
- `Elérhető`: a lecke elindítható.
- `Folyamatban`: a tanuló a lecke kötelező lépéseit hajtja végre.
- `Teljesítve`: a tanuló minden kötelező lépést helyesen végrehajtott.

## Transitions

- `Zárolt` → `Elérhető`: az előző tanulási lépés teljesítve.
- `Elérhető` → `Folyamatban`: a tanuló elindítja a leckét.
- `Folyamatban` → `Teljesítve`: minden kötelező lépés helyesen megtörtént; a rendszer elérhetővé teszi a következő tanulási lépést.
- `Folyamatban` → `Folyamatban`: szabálytalan lépés esetén a rendszer magyarázatot ad, és az állapot változatlan marad.
- `Teljesítve` → `Elérhető`: a tanulási előrehaladás törlése után.

## Derivation

Level: partly-inferred
Source: change/specs/guided-learning/spec.md · Vezetett kezdőlecke
Source: change/specs/guided-learning/spec.md · Tanulási előrehaladás
Decided-by: agent-decided
Quote: "a rendszer teljesítettként jelöli a leckét és elérhetővé teszi a következő tanulási lépést" (change/specs/guided-learning/spec.md, Lecke sikeres befejezése)
Inferred: A `Zárolt` állapotot a „elérhetővé teszi a következő tanulási lépést" megfogalmazásból vezettem le; egyik forrás sem mondja ki, hogy a leckék valóban zárolva indulnak, sem azt, hogy a sorrend lineáris-e.
