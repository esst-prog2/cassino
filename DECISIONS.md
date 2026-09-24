# Döntések, amelyeket a megvalósítás során magamnak kellett meghoznom

Minden tétel egy olyan pont, ahol a narratív specifikáció (`openspec/changes/mobile-hungarian-casino-pwa/`)
nem adott választ. Mindegyiknél jelzem, hogy a **műszaki modell** (`.kotta/spec/`) vagy a tervezési
jelentés eldöntött kérdései megválaszolták-e, vagy sem — és ha nem, mi lett a döntés és hol a hiány.

Jelölés: **[MODELL]** = a műszaki modell (vagy a planning-report eldöntött kérdése) válaszolta meg;
**[SAJÁT]** = sem a narratíva, sem a modell nem válaszolta meg, én döntöttem.

---

- **[MODELL] A győzelmi küszöb összpont vagy biztos pont?** A narratív `hungarian-casino-gameplay`
  követelménytörzs és forgatókönyve eltért. A modell `Pontbontás` entitása és a `Pontszámító`
  interfész egyértelműen biztos pontot ír, 27 lapos / 7 pikkes visszavonhatatlansági küszöbbel.
  Ezt implementáltam (`src/domain/scoring.ts`). Hiány nincs.

- **[MODELL] Ki kezdi a leosztásokat?** A narratíva csak annyit írt, hogy „kijelöli a kezdő
  játékost”. A modell (`Az új kört az utolsó ütést végrehajtó fél kezdi`, 5. döntés) kimondja:
  első leosztás sorsolással, minden továbbit az előző leosztás utolsó ütője kezd, osztóváltás nincs.
  Implementálva `ujJatszma` / `kovetkezoLeosztas` függvényben.

- **[MODELL] A tábla utáni második akció lehet-e ütés, és keletkezhet-e belőle újabb tábla?**
  A narratív forgatókönyv csak lerakást írt. A modell `A tábla utáni körsorrend` szabálya és
  a `A leosztás körmenete` állapotgép szerint a második akció ütés is lehet, és újabb táblát ad.
  Implementálva `zarjLe()`-ben, tesztelve `engine.test.ts`-ben.

- **[SAJÁT] Kihez kerül az asztali maradék, ha a leosztásban egyetlen ütés sem történt?**
  Sem a narratíva, sem a modell nem mondja meg (az `utolsoUto` fogalmilag nem létezne).
  Döntés: az `utolsoUto` mezőt a leosztás kezdőjével inicializálom, így a maradék a kezdőé lesz,
  és a „mindkét kéz üres → az utolsó ütő kezd” szabálynak is mindig van értelmezése.
  Hiány: a modellben nincs szabály a „nulla ütéses leosztás” határesetére.

- **[SAJÁT] A `2+2` profil alappontösszege.** A narratív spec és a modell is azt állítja, hogy a
  `2+2` profilban az alappontok összege 12. Ez aritmetikailag nem áll: 2 (kártyatöbbség) + 2
  (pikktöbbség) + 2 (káró 10) + 1 (pikk 2) + 4 (ászok) = 11, ugyanúgy, mint a `3+1` profilban
  (a 3→2 csökkenést a 1→2 növekedés kiegyenlíti). A 12-es szám a Wikipédia-féle `3+2` profilra
  igaz. Döntés: a szabályt implementáltam (súlyok cseréje, 11 pontos küszöb mindkettőben), a
  „12” állítást nem kódoltam sehova; a `Pontszámító` interfész maga is kimondja, hogy az
  alappontösszeg nem validációs feltétel. Hiány: a spec és a modell szövege téves számot tartalmaz.

- **[SAJÁT] Bemondható-e a győzelem soron kívül?** Egyik forrás sem mondja meg, hogy a „Kint
  vagyok” csak a saját körben adható-e le. Döntés: a bemondás bármikor leadható, amíg a játszma
  fut, mert a feltétel a biztos pontokon áll, nem a körön. Hiány: a `Győzelem 11 pontnál,
  bemondással` szabály nem rendelkezik a bemondás időzítéséről.

- **[SAJÁT] Mit lát a bot a pontállásból?** A `Játékosnézet` entitás „a pontállást” sorolja fel,
  de a lapmemóriát tiltja. Döntés: a nézet csak összesített számokat kap (játszmapont, biztos pont,
  gyűjtött lapszám, pikkszám, tábla), konkrét lapazonosítót nem — így a többségi állás számítható,
  de lapnyilvántartás nincs. A talonból csak a hátralévő lapok darabszáma kerül át, a sorrend nem.
  Hiány: a modell nem bontja fel, mit jelent pontosan „a pontállás”.

- **[SAJÁT] A normál bot heurisztikájának konkrét súlyai.** A modell csak a szempontokat sorolja
  (közvetlen pontszerzés, tábla, lapok, pikkek, következőhelyzet-kockázat), a súlyokat nem.
  Döntés: `3×pontérték + 2,5×tábla + 0,35×lapszám + 0,5×pikkszám − kockázat`, ahol a kockázat az
  asztalon hagyott pontérték, lapszám és a „egyben elvihető” állapot függvénye
  (`src/application/bot.ts`). Hiány: a modell szándékosan nem nevesít súlyokat.

- **[SAJÁT] Az oktató bot prioritássorrendje.** A modell csak „egyszerű, reprodukálható
  prioritásokat” követel. Döntés: 1. tábla, 2. több pontlapérték, 3. több lap, 4. több pikk,
  5. stabil lépéskulcs; lerakásnál: 1. ne adjon oda pontlapot, 2. magasabb lapérték, 3. stabil kulcs.
  Hiány: a konkrét sorrend sehol nincs kimondva.
