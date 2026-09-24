import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Reszponzív játéktér: gépi kéz, talon, asztal, emberi kéz, pontállás és műveletsáv.
 *
 * Fedett specifikáció:
 * - `offline-mobile-pwa` · "Mobilos játéktér" (320 CSS-pixeltől, vízszintes görgetés nélkül).
 * - `guided-learning` · "Szabályos lépések felfedezése", "Hibák tanító visszajelzése".
 * - BR "A bekapcsolt és a kikapcsolt segítség különbsége".
 */
import { useMemo, useState } from 'react';
import { segitsegNezet } from '../../application';
import { bemondhato, cardName, halmozottBiztosPont, leosztasSzakasz, pontbontasAllapotbol, sumValues, } from '../../domain';
import { SZAKASZ_SZOVEG, elutasitasSzovege } from '../../content/szovegek';
import { Kartya } from './Kartya';
function pontSzoveg(state, jatekos) {
    return `${state.jatszmaPontok[jatekos]} játszmapont, ${halmozottBiztosPont(state, jatekos)} biztos`;
}
export function Jatekter({ state, segitseg, botGondolkodik, botMagyarazat, onParancs, onSegitsegKeres, korlatozas, }) {
    const [kivalasztottKez, setKivalasztottKez] = useState([]);
    const [kivalasztottAsztal, setKivalasztottAsztal] = useState([]);
    const [uzenet, setUzenet] = useState(null);
    const [segitsegNyitva, setSegitsegNyitva] = useState(false);
    const emberKovetkezik = state.soronLevo === 'ember' && state.fazis !== 'pontozva' && state.fazis !== 'jatszma-vege';
    const segitsegAdat = useMemo(() => segitsegNezet(state, 'ember', kivalasztottKez, segitseg && emberKovetkezik), [state, kivalasztottKez, segitseg, emberKovetkezik]);
    const bontas = pontbontasAllapotbol(state);
    const tisztit = () => {
        setKivalasztottKez([]);
        setKivalasztottAsztal([]);
    };
    const valtKez = (lap) => {
        setUzenet(null);
        setKivalasztottKez((elozo) => elozo.includes(lap.id) ? elozo.filter((id) => id !== lap.id) : [...elozo, lap.id]);
    };
    const valtAsztal = (lap) => {
        setUzenet(null);
        setKivalasztottAsztal((elozo) => elozo.includes(lap.id) ? elozo.filter((id) => id !== lap.id) : [...elozo, lap.id]);
    };
    const kuld = (parancs) => {
        const eredmeny = onParancs(parancs);
        if (!eredmeny)
            return;
        if (eredmeny.ok) {
            tisztit();
            setUzenet(null);
        }
        else {
            setUzenet(elutasitasSzovege(eredmeny.reason, eredmeny.reszletek));
        }
    };
    const kezLapok = state.kezek.ember;
    const gepKez = state.kezek.gep;
    const szakasz = leosztasSzakasz(state);
    const kivalasztottKezOsszeg = sumValues(kezLapok.filter((l) => kivalasztottKez.includes(l.id)));
    const kivalasztottAsztalOsszeg = sumValues(state.asztal.filter((l) => kivalasztottAsztal.includes(l.id)));
    const kartyaAllapot = (id, kivalasztott, ajanlott) => {
        if (kivalasztott.includes(id))
            return 'kivalasztva';
        if (ajanlott)
            return 'szabalyos';
        return 'alap';
    };
    const ajanlottAsztaliLapok = new Set(segitsegAdat.ajanlatok.flatMap((a) => [...a.asztaliLapok]));
    return (_jsxs("section", { className: "jatekter", "aria-label": "J\u00E1t\u00E9kt\u00E9r", children: [_jsxs("header", { className: "pontsav", children: [_jsxs("div", { className: "pontsav__oldal", children: [_jsx("span", { className: "pontsav__nev", children: "G\u00E9p" }), _jsx("span", { className: "pontsav__pont", children: pontSzoveg(state, 'gep') })] }), _jsxs("div", { className: "pontsav__kozep", children: [_jsxs("span", { className: "cimke", children: ["Profil: ", state.profil] }), _jsxs("span", { className: "cimke", children: [state.leosztasSorszam, ". leoszt\u00E1s"] }), _jsx("span", { className: "cimke", children: SZAKASZ_SZOVEG[szakasz] ?? szakasz })] }), _jsxs("div", { className: "pontsav__oldal", children: [_jsx("span", { className: "pontsav__nev", children: "Te" }), _jsx("span", { className: "pontsav__pont", children: pontSzoveg(state, 'ember') })] })] }), _jsxs("div", { className: "sor sor--gep", "aria-label": "A g\u00E9p keze", children: [_jsxs("h2", { className: "sor__cim", children: ["G\u00E9p keze (", gepKez.length, " lap)"] }), _jsx("div", { className: "lapsor lapsor--atlapolt", children: gepKez.map((lap) => (_jsx(Kartya, { lap: lap, hatlap: !state.kezekFelfedve, meret: "kicsi" }, lap.id))) }), _jsxs("p", { className: "talon", children: ["Talon: ", state.talon.length, " lap"] })] }), _jsxs("div", { className: "sor sor--asztal", children: [_jsxs("h2", { className: "sor__cim", children: ["Asztal (", state.asztal.length, " lap)"] }), _jsxs("div", { className: "lapsor lapsor--racs", role: "group", "aria-label": "Asztali lapok", children: [state.asztal.map((lap) => (_jsx(Kartya, { lap: lap, allapot: kartyaAllapot(lap.id, kivalasztottAsztal, ajanlottAsztaliLapok.has(lap.id)), onValaszt: valtAsztal, letiltva: !emberKovetkezik }, lap.id))), state.asztal.length === 0 && _jsx("p", { className: "ures", children: "Az asztal \u00FCres." })] })] }), _jsxs("div", { className: "sor sor--kez", children: [_jsxs("h2", { className: "sor__cim", children: ["A te kezed (", kezLapok.length, " lap)"] }), _jsx("div", { className: "lapsor", role: "group", "aria-label": "Saj\u00E1t k\u00E9zlapok", children: kezLapok.map((lap) => (_jsx(Kartya, { lap: lap, allapot: kartyaAllapot(lap.id, kivalasztottKez, segitsegAdat.szabalyosKezlapok.includes(lap.id)), onValaszt: valtKez, letiltva: !emberKovetkezik }, lap.id))) })] }), _jsxs("p", { className: "allapotsor", role: "status", "aria-live": "polite", children: [botGondolkodik
                        ? 'A gép gondolkodik…'
                        : state.fazis === 'jatszma-vege'
                            ? `A játszma véget ért. Győztes: ${state.gyoztes === 'ember' ? 'Te' : 'a gép'}.`
                            : state.fazis === 'pontozva'
                                ? 'A leosztás pontozva.'
                                : emberKovetkezik
                                    ? 'Te következel.'
                                    : 'A gép következik.', kivalasztottKez.length > 0 && ` Kijelölt kézlapok összege: ${kivalasztottKezOsszeg}.`, kivalasztottAsztal.length > 0 &&
                        ` Kijelölt asztali lapok összege: ${kivalasztottAsztalOsszeg}.`] }), korlatozas && _jsx("p", { className: "uzenet uzenet--info", children: korlatozas }), uzenet && (_jsx("p", { className: "uzenet uzenet--hiba", role: "alert", children: uzenet })), botMagyarazat && (_jsx("p", { className: "uzenet uzenet--oktato", "data-teszt": "bot-magyarazat", children: botMagyarazat.fajta === 'utes'
                    ? `A gép a(z) ${botMagyarazat.kezlapok.join(' és ')} lappal elvitte: ${botMagyarazat.asztaliLapok.join(', ')} — mindkét oldal összege ${botMagyarazat.osszeg}.${botMagyarazat.tabla ? ' Ezzel kiürült az asztal: tábla!' : ''}${botMagyarazat.pontlapok.length ? ` Pontszerző lap: ${botMagyarazat.pontlapok.join(', ')}.` : ''}`
                    : `A gépnek nem volt szabályos ütése, ezért lerakta: ${botMagyarazat.kezlapok.join(', ')}.` })), segitsegNyitva && segitsegAdat.aktiv && (_jsxs("div", { className: "segitseg", "data-teszt": "segitseg-panel", children: [_jsx("p", { children: segitsegAdat.szabalySzoveg }), segitsegAdat.szabalyosKezlapok.length > 0 && (_jsxs("p", { children: ["Szab\u00E1lyos \u00FCt\u00E9st ad\u00F3 k\u00E9zlapok:", ' ', segitsegAdat.szabalyosKezlapok
                                .map((id) => cardName(kezLapok.find((l) => l.id === id)))
                                .join(', '), "."] })), segitsegAdat.osszegMagyarazat && _jsxs("p", { children: ["Kijel\u00F6l\u00E9sed: ", segitsegAdat.osszegMagyarazat] }), _jsx("ul", { children: segitsegAdat.ajanlatok.map((a) => (_jsx("li", { children: a.magyarazat }, a.asztaliLapok.join('-')))) })] })), _jsxs("div", { className: "muveletsav", role: "group", "aria-label": "M\u0171veletek", children: [_jsx("button", { type: "button", onClick: () => kuld({ type: 'utes', kezlapok: kivalasztottKez, asztaliLapok: kivalasztottAsztal }), disabled: !emberKovetkezik || kivalasztottKez.length === 0, children: "\u00DCt\u00E9s" }), _jsx("button", { type: "button", onClick: () => {
                            const elso = kivalasztottKez[0];
                            if (elso)
                                kuld({ type: 'lerakas', kezlap: elso });
                        }, disabled: !emberKovetkezik || kivalasztottKez.length !== 1, children: "Lerak\u00E1s" }), _jsx("button", { type: "button", onClick: tisztit, disabled: kivalasztottKez.length + kivalasztottAsztal.length === 0, children: "M\u00E9gse" }), _jsx("button", { type: "button", onClick: () => {
                            setSegitsegNyitva((x) => !x);
                            if (!segitsegNyitva)
                                onSegitsegKeres?.();
                        }, disabled: !segitseg, "aria-pressed": segitsegNyitva, children: "Seg\u00EDts\u00E9g" }), _jsx("button", { type: "button", className: bemondhato(state, 'ember') ? 'kiemelt' : '', onClick: () => kuld({ type: 'bemondas' }), disabled: state.fazis === 'jatszma-vege', children: "Kint vagyok" })] }), segitseg && bemondhato(state, 'ember') && state.fazis !== 'jatszma-vege' && (_jsx("p", { className: "uzenet uzenet--info", "data-teszt": "bemondas-jelzes", children: "Megvan a 11 biztos pontod: bemondhatod a gy\u0151zelmet." })), _jsxs("details", { className: "pontbontas", children: [_jsx("summary", { children: "Pontbont\u00E1s (foly\u00F3 leoszt\u00E1s)" }), ['ember', 'gep'].map((jatekos) => (_jsxs("div", { children: [_jsx("h3", { children: jatekos === 'ember' ? 'Te' : 'Gép' }), _jsx("ul", { children: bontas[jatekos].tetelek.map((t) => (_jsxs("li", { children: [t.cimke, ": ", t.pont, " pont ", t.biztos ? '(biztos)' : '(még nem dőlt el)', " \u2014", ' ', t.reszletek] }, t.kategoria))) })] }, jatekos)))] })] }));
}
