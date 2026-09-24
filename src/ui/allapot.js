import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Alkalmazásállapot: beállítások, tanulási előrehaladás, statisztika és az aktív játszma.
 *
 * A mentés automatikus; a nem biztonságosan betölthető mentést nem alkalmazzuk, hanem
 * érthető tájékoztatást adunk és új játszmát ajánlunk (BR "Nem biztonságosan betölthető
 * mentés nem kerül alkalmazásra").
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, } from 'react';
import { ALAP_BEALLITASOK, URES_ELOREHALADAS, jatszmaBefejezve, leckeTeljesitve, segitsegetKert, } from '../application';
import { kovetkezoLeosztas, seededRandom, ujJatszma, vegrehajt } from '../domain';
import { URES_STATISZTIKA, keszitsTarolokat } from '../persistence';
/** Böngészős kriptográfiai véletlenforrás; teszteknél seedelt forrás injektálható. */
export function bongeszoRandom() {
    return {
        next() {
            const kripto = globalThis.crypto;
            if (kripto?.getRandomValues) {
                const puffer = new Uint32Array(1);
                kripto.getRandomValues(puffer);
                return puffer[0] / 4294967296;
            }
            return Math.random();
        },
    };
}
const Kontextus = createContext(null);
export function AlkalmazasProvider({ children, tarolok, random }) {
    const tar = useMemo(() => tarolok ?? keszitsTarolokat(), [tarolok]);
    const veletlen = useMemo(() => random ?? bongeszoRandom(), [random]);
    const [beallitasok, setBeallitasok] = useState(ALAP_BEALLITASOK);
    const [elorehaladas, setElorehaladas] = useState(URES_ELOREHALADAS);
    const [statisztika, setStatisztika] = useState(URES_STATISZTIKA);
    const [jatszma, setJatszma] = useState(null);
    const [mentesFigyelmeztetes, setFigyelmeztetes] = useState(null);
    const betoltve = useRef(false);
    // Induláskor: sémaellenőrzött betöltés minden rekordra.
    useEffect(() => {
        if (betoltve.current)
            return;
        betoltve.current = true;
        const figyelmeztetesek = [];
        const b = tar.beallitasok.olvas();
        if (b.status === 'ok')
            setBeallitasok(b.adat);
        else if (b.status === 'nem-kompatibilis')
            figyelmeztetesek.push(`Beállítások: ${b.ok}`);
        const t = tar.tanulas.olvas();
        if (t.status === 'ok')
            setElorehaladas(t.adat);
        else if (t.status === 'nem-kompatibilis')
            figyelmeztetesek.push(`Tanulási előrehaladás: ${t.ok}`);
        const s = tar.statisztika.olvas();
        if (s.status === 'ok')
            setStatisztika(s.adat);
        const j = tar.jatszma.olvas();
        if (j.status === 'ok')
            setJatszma(j.adat);
        else if (j.status === 'nem-kompatibilis') {
            figyelmeztetesek.push(`Mentett játszma: ${j.ok} Indíts új játszmát.`);
            tar.jatszma.torol();
        }
        if (figyelmeztetesek.length > 0)
            setFigyelmeztetes(figyelmeztetesek.join(' '));
    }, [tar]);
    const mentsdBeallitasokat = useCallback((uj) => {
        setBeallitasok(uj);
        tar.beallitasok.ir(uj);
    }, [tar]);
    const mentsdElorehaladast = useCallback((uj) => {
        setElorehaladas(uj);
        tar.tanulas.ir(uj);
    }, [tar]);
    const mentsdJatszmat = useCallback((uj) => {
        setJatszma(uj);
        if (uj === null)
            tar.jatszma.torol();
        else
            tar.jatszma.ir(uj);
    }, [tar]);
    const zardLeAJatszmat = useCallback((uj) => {
        if (uj.gyoztes === null)
            return;
        const ujStat = {
            verzio: 1,
            jatszottJatszmak: statisztika.jatszottJatszmak + 1,
            nyertJatszmak: statisztika.nyertJatszmak + (uj.gyoztes === 'ember' ? 1 : 0),
            osszesTabla: statisztika.osszesTabla + uj.tablak.filter((t) => t.jatekos === 'ember').length,
        };
        setStatisztika(ujStat);
        tar.statisztika.ir(ujStat);
        mentsdElorehaladast(jatszmaBefejezve(elorehaladas, beallitasok.segitseg));
    }, [statisztika, tar, mentsdElorehaladast, elorehaladas, beallitasok.segitseg]);
    const inditsUjJatszmat = useCallback(() => {
        mentsdJatszmat(ujJatszma({ random: veletlen, profil: beallitasok.profil }));
    }, [mentsdJatszmat, veletlen, beallitasok.profil]);
    const hajtsVegre = useCallback((parancs, jatekos = 'ember') => {
        if (!jatszma)
            return null;
        const eredmeny = vegrehajt(jatszma, parancs.type === 'bemondas' ? jatekos : jatszma.soronLevo, parancs);
        if (eredmeny.ok) {
            mentsdJatszmat(eredmeny.state);
            if (eredmeny.state.gyoztes !== null)
                zardLeAJatszmat(eredmeny.state);
        }
        return eredmeny;
    }, [jatszma, mentsdJatszmat, zardLeAJatszmat]);
    const inditsKovetkezoLeosztast = useCallback(() => {
        if (!jatszma)
            return;
        mentsdJatszmat(kovetkezoLeosztas(jatszma, veletlen));
    }, [jatszma, mentsdJatszmat, veletlen]);
    const ertek = useMemo(() => ({
        beallitasok,
        elorehaladas,
        statisztika,
        jatszma,
        mentesFigyelmeztetes,
        taroloElerheto: tar.elerheto,
        random: veletlen,
        inditsUjJatszmat,
        hajtsVegre,
        inditsKovetkezoLeosztast,
        allitsdSegitseget: (bekapcsolva) => mentsdBeallitasokat({ ...beallitasok, segitseg: bekapcsolva }),
        jegyezdASegitsegkerest: () => mentsdElorehaladast(segitsegetKert(elorehaladas)),
        allitsdProfilt: (profil) => mentsdBeallitasokat({ ...beallitasok, profil }),
        allitsdBotSzintet: (botSzint) => mentsdBeallitasokat({ ...beallitasok, botSzint }),
        jelodLeckeTeljesitve: (leckeId) => mentsdElorehaladast(leckeTeljesitve(elorehaladas, leckeId)),
        torolATanulast: () => {
            setElorehaladas(URES_ELOREHALADAS);
            tar.tanulas.torol();
        },
        torolMindenHelyiAdatot: () => {
            tar.torolMindent();
            setBeallitasok(ALAP_BEALLITASOK);
            setElorehaladas(URES_ELOREHALADAS);
            setStatisztika(URES_STATISZTIKA);
            setJatszma(null);
            setFigyelmeztetes(null);
        },
        zardLeAFigyelmeztetest: () => setFigyelmeztetes(null),
    }), [
        beallitasok,
        elorehaladas,
        statisztika,
        jatszma,
        mentesFigyelmeztetes,
        tar,
        veletlen,
        inditsUjJatszmat,
        hajtsVegre,
        inditsKovetkezoLeosztast,
        mentsdBeallitasokat,
        mentsdElorehaladast,
    ]);
    return _jsx(Kontextus.Provider, { value: ertek, children: children });
}
export function useAlkalmazas() {
    const ertek = useContext(Kontextus);
    if (!ertek)
        throw new Error('Az AlkalmazasProvider hiányzik a fa fölül.');
    return ertek;
}
/** Tesztekhez: determinisztikus véletlenforrás. */
export const tesztRandom = (seed = 1) => seededRandom(seed);
