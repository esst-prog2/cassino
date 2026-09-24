import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Játék képernyő: a gépi kör ütemezve fut, a felület nem blokkol, és a játékos
 * nem léphet a bot körében — QA "A gépi lépés válaszideje".
 */
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { botLepes, keszitsNezetet } from '../../application';
import { bemondhato, lepesParancsa, masikJatekos, pontbontasAllapotbol, GYOZELMI_KUSZOB, } from '../../domain';
import { useAlkalmazas } from '../allapot';
import { Jatekter } from '../components/Jatekter';
/** A gép gondolkodási ideje: látható visszajelzés, de bőven az 1 másodperces kereten belül. */
export const GEP_GONDOLKODASI_IDO_MS = 450;
export function Jatek() {
    const alkalmazas = useAlkalmazas();
    const { jatszma, beallitasok, hajtsVegre, inditsKovetkezoLeosztast, random } = alkalmazas;
    const [gondolkodik, setGondolkodik] = useState(false);
    const [botMagyarazat, setBotMagyarazat] = useState(null);
    const gepKovetkezik = jatszma !== null &&
        jatszma.soronLevo === 'gep' &&
        jatszma.fazis !== 'pontozva' &&
        jatszma.fazis !== 'jatszma-vege';
    useEffect(() => {
        if (!jatszma || !gepKovetkezik) {
            setGondolkodik(false);
            return;
        }
        setGondolkodik(true);
        const idozito = setTimeout(() => {
            // A gépi ellenfél automatikusan bemond, amikor eléri a feltételt.
            if (bemondhato(jatszma, 'gep')) {
                hajtsVegre({ type: 'bemondas' }, 'gep');
                setGondolkodik(false);
                return;
            }
            const dontes = botLepes(keszitsNezetet(jatszma, 'gep'), {
                szint: beallitasok.botSzint,
                random,
                segitseg: beallitasok.segitseg,
            });
            setBotMagyarazat(dontes.magyarazat);
            hajtsVegre(lepesParancsa(dontes.move));
            setGondolkodik(false);
        }, GEP_GONDOLKODASI_IDO_MS);
        return () => clearTimeout(idozito);
    }, [jatszma, gepKovetkezik, beallitasok.botSzint, beallitasok.segitseg, hajtsVegre, random]);
    // Kikapcsolt segítségnél nem marad a képernyőn korábbi magyarázat.
    useEffect(() => {
        if (!beallitasok.segitseg)
            setBotMagyarazat(null);
    }, [beallitasok.segitseg]);
    const onParancs = useCallback((parancs) => {
        if (gondolkodik)
            return null;
        setBotMagyarazat(null);
        return hajtsVegre(parancs);
    }, [hajtsVegre, gondolkodik]);
    if (!jatszma) {
        return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Nincs fut\u00F3 j\u00E1tszma" }), _jsx("p", { children: "Ind\u00EDts \u00FAjat, vagy t\u00E9rj vissza a kezd\u0151oldalra." }), _jsx(Link, { className: "gomb", to: "/uj-jatek", children: "\u00DAj j\u00E1t\u00E9k" })] }));
    }
    const bontas = pontbontasAllapotbol(jatszma, true);
    return (_jsxs("section", { className: "lap lap--jatek", children: [_jsx("h1", { className: "rejtett", children: "Magyar Kaszin\u00F3 j\u00E1tszma" }), _jsxs("label", { className: "kapcsolo", children: [_jsx("input", { type: "checkbox", checked: beallitasok.segitseg, onChange: (e) => alkalmazas.allitsdSegitseget(e.target.checked) }), "Seg\u00EDts\u00E9g ", beallitasok.segitseg ? 'bekapcsolva' : 'kikapcsolva'] }), _jsx(Jatekter, { state: jatszma, segitseg: beallitasok.segitseg, botGondolkodik: gondolkodik, botMagyarazat: beallitasok.segitseg ? botMagyarazat : null, onParancs: onParancs, onSegitsegKeres: alkalmazas.jegyezdASegitsegkerest }), jatszma.fazis === 'pontozva' && (_jsxs("div", { className: "osszegzo", "data-teszt": "leosztas-osszegzo", children: [_jsxs("h2", { children: [jatszma.leosztasSorszam, ". leoszt\u00E1s v\u00E9ge"] }), ['ember', 'gep'].map((jatekos) => (_jsxs("div", { children: [_jsx("h3", { children: jatekos === 'ember' ? 'Te' : 'Gép' }), _jsx("ul", { children: bontas[jatekos].tetelek.map((t) => (_jsxs("li", { children: [t.cimke, ": ", t.pont, " pont \u2014 ", t.reszletek] }, t.kategoria))) }), _jsxs("p", { children: ["Leoszt\u00E1s \u00F6sszesen: ", bontas[jatekos].osszesen, " \u00B7 J\u00E1tszma\u00E1ll\u00E1s:", ' ', jatszma.jatszmaPontok[jatekos], " / ", GYOZELMI_KUSZOB] })] }, jatekos))), bemondhato(jatszma, 'ember') ? (_jsx("p", { children: "El\u00E9rted a k\u00FCsz\u00F6b\u00F6t: mondd be a \u201EKint vagyok\u201D-ot a lez\u00E1r\u00E1shoz." })) : bemondhato(jatszma, masikJatekos('ember')) ? (_jsx("p", { children: "A g\u00E9p el\u00E9rte a k\u00FCsz\u00F6b\u00F6t." })) : (_jsx("button", { type: "button", className: "kiemelt", onClick: inditsKovetkezoLeosztast, children: "K\u00F6vetkez\u0151 leoszt\u00E1s" }))] })), jatszma.fazis === 'jatszma-vege' && (_jsxs("div", { className: "osszegzo", "data-teszt": "jatszma-osszegzo", children: [_jsx("h2", { children: "V\u00E9ge a j\u00E1tszm\u00E1nak" }), _jsxs("p", { children: ["Gy\u0151ztes: ", jatszma.gyoztes === 'ember' ? 'Te' : 'a gép', " \u2014 v\u00E9g\u00E1ll\u00E1s:", ' ', jatszma.jatszmaPontok.ember, " : ", jatszma.jatszmaPontok.gep] }), _jsx("button", { type: "button", className: "kiemelt", onClick: alkalmazas.inditsUjJatszmat, children: "\u00DAj j\u00E1t\u00E9k" }), _jsx(Link, { className: "gomb", to: "/", children: "Kezd\u0151oldal" })] }))] }));
}
