# A kártyagrafikák forrása és licence

- **Forrás:** <https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards>
- **Tartalom:** teljes, 54 lapos pakli (52 lap + 2 joker) és két hátlap, SVG és PNG formátumban.
  Ebbe az alkalmazásba az 52 használt lap SVG-je és egy hátlap került be.
- **Licenc:** CC0 1.0 Universal (közkincs). A licenc teljes szövege: `public/LICENC-kartyak.txt`.
- **Csomagolás:** a fájlok helyi másolatként kerülnek a buildbe (`public/kartyak/`), és a service
  worker előre gyorsítótárazza őket. Futásidőben NINCS hotlinkelés külső forrásra.
- **Fájlnevek:** a kártya stabil azonosítója, pl. `P1.svg` = pikk ász, `R10.svg` = káró 10,
  `T13.svg` = treff király. Színkódok: `P` = pikk, `K` = kőr, `R` = káró, `T` = treff.
  A hátlap: `hatlap.svg`.

A döntés a tervezési fázis 13. operátori döntése: kész CC0/közkincs pakli kerül a buildbe,
nevesített forrásból, a licencfájljával együtt; generált pakli legfeljebb tartalék.
