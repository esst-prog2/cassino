import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Kezdőoldal, új játék, tanulás, lecke, szabályismertetők és beállítások képernyők.
 */
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { botLepes, keszitsNezetet, leckeAllapota } from '../../application';
import { LECKEK, leckeById } from '../../content/leckek';
import { JATSZHATOSAG_CIMKE, VALTOZATOK, valtozatById } from '../../content/valtozatok';
import { PROFILOK, epitsAllapotot, moveKey, seededRandom, vegrehajt } from '../../domain';
import { useAlkalmazas } from '../allapot';
import { Jatekter } from '../components/Jatekter';
// ---------------------------------------------------------------------------
export function Kezdolap() {
    const { jatszma, elorehaladas, statisztika, mentesFigyelmeztetes, zardLeAFigyelmeztetest, taroloElerheto, } = useAlkalmazas();
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Magyar Kaszin\u00F3" }), _jsx("p", { children: "K\u00E9tj\u00E1t\u00E9kos magyar Kaszin\u00F3 g\u00E9pi ellenf\u00E9llel: tanulj j\u00E1t\u00E9k k\u00F6zben, offline is, fi\u00F3k \u00E9s szerver n\u00E9lk\u00FCl." }), mentesFigyelmeztetes && (_jsxs("div", { className: "uzenet uzenet--hiba", role: "alert", children: [_jsx("p", { children: mentesFigyelmeztetes }), _jsx("button", { type: "button", onClick: zardLeAFigyelmeztetest, children: "Rendben" })] })), !taroloElerheto && (_jsx("p", { className: "uzenet uzenet--info", children: "A b\u00F6ng\u00E9sz\u0151 helyi t\u00E1ra nem \u00E9rhet\u0151 el, ez\u00E9rt a halad\u00E1s csak eddig a munkamenetig \u0151rz\u0151dik meg." })), _jsxs("nav", { className: "menu", children: [_jsx(Link, { className: "gomb kiemelt", to: "/tanulas", children: "Tanul\u00E1s" }), _jsx(Link, { className: "gomb", to: "/uj-jatek", children: "\u00DAj j\u00E1t\u00E9k" }), jatszma && (_jsx(Link, { className: "gomb", to: "/jatek", "data-teszt": "folytatas", children: "J\u00E1tszma folytat\u00E1sa" })), _jsx(Link, { className: "gomb", to: "/szabalyok", children: "Szab\u00E1lyok" }), _jsx(Link, { className: "gomb", to: "/beallitasok", children: "Be\u00E1ll\u00EDt\u00E1sok" })] }), _jsxs("dl", { className: "statisztika", children: [_jsx("dt", { children: "Teljes\u00EDtett leck\u00E9k" }), _jsxs("dd", { children: [elorehaladas.teljesitettLeckek.length, " / ", LECKEK.length] }), _jsx("dt", { children: "Lej\u00E1tszott j\u00E1tszm\u00E1k" }), _jsx("dd", { children: statisztika.jatszottJatszmak }), _jsx("dt", { children: "Megnyert j\u00E1tszm\u00E1k" }), _jsx("dd", { children: statisztika.nyertJatszmak }), _jsx("dt", { children: "Seg\u00EDts\u00E9g n\u00E9lk\u00FCl befejezett j\u00E1tszm\u00E1k" }), _jsx("dd", { children: elorehaladas.segitsegNelkulBefejezettJatszmak })] })] }));
}
// ---------------------------------------------------------------------------
export function UjJatek() {
    const { beallitasok, allitsdProfilt, allitsdBotSzintet, inditsUjJatszmat, jatszma } = useAlkalmazas();
    const navigate = useNavigate();
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "\u00DAj j\u00E1tszma" }), _jsxs("fieldset", { children: [_jsx("legend", { children: "Pontoz\u00E1si profil" }), Object.keys(PROFILOK).map((id) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: "profil", value: id, checked: beallitasok.profil === id, onChange: () => allitsdProfilt(id) }), PROFILOK[id].nev, " \u2014 k\u00E1rtyat\u00F6bbs\u00E9g ", PROFILOK[id].kartyatobbseg, ", pikkt\u00F6bbs\u00E9g", ' ', PROFILOK[id].pikktobbseg] }, id))), jatszma && jatszma.fazis !== 'jatszma-vege' && (_jsxs("p", { className: "uzenet uzenet--info", "data-teszt": "profil-figyelmeztetes", children: ["Fut egy j\u00E1tszma a(z) ", jatszma.profil, " profillal. A profilv\u00E1lt\u00E1s csak az \u00FAj j\u00E1tszm\u00E1ra \u00E9rv\u00E9nyes; a fut\u00F3 j\u00E1tszma szab\u00E1lyai v\u00E1ltozatlanok."] }))] }), _jsxs("fieldset", { children: [_jsx("legend", { children: "G\u00E9pi ellenf\u00E9l szintje" }), ['oktato', 'normal'].map((szint) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: "szint", value: szint, checked: beallitasok.botSzint === szint, onChange: () => allitsdBotSzintet(szint) }), szint === 'oktato' ? 'Oktató' : 'Normál'] }, szint))), _jsx("p", { className: "sugo", children: "A szint f\u00FCggetlen a seg\u00EDts\u00E9g kapcsol\u00F3j\u00E1t\u00F3l: b\u00E1rmelyik szint b\u00E1rmelyik \u00E1ll\u00E1ssal j\u00E1tszhat\u00F3." })] }), _jsx("button", { type: "button", className: "kiemelt", onClick: () => {
                    inditsUjJatszmat();
                    navigate('/jatek');
                }, children: "Ind\u00EDt\u00E1s" })] }));
}
// ---------------------------------------------------------------------------
export function Tanulas() {
    const { elorehaladas, torolATanulast } = useAlkalmazas();
    const [megerosites, setMegerosites] = useState(false);
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Tanul\u00E1s" }), _jsx("p", { children: "A leck\u00E9k egym\u00E1sra \u00E9p\u00FClnek: a teljes\u00EDtett lecke oldja fel a k\u00F6vetkez\u0151 tanul\u00E1si l\u00E9p\u00E9st." }), _jsx("ol", { className: "leckelista", children: [...LECKEK]
                    .sort((a, b) => a.sorrend - b.sorrend)
                    .map((lecke) => {
                    const allapot = leckeAllapota(elorehaladas, lecke);
                    return (_jsx("li", { "data-allapot": allapot, children: allapot === 'zarolt' ? (_jsxs("span", { children: [lecke.cim, " \u2014 z\u00E1rolt (el\u0151bb teljes\u00EDtsd az el\u0151z\u0151t)"] })) : (_jsxs(Link, { to: `/tanulas/${lecke.id}`, children: [lecke.cim, " \u2014 ", allapot === 'teljesitve' ? 'teljesítve' : 'elérhető'] })) }, lecke.id));
                }) }), _jsx("h2", { children: "El\u0151rehalad\u00E1s t\u00F6rl\u00E9se" }), _jsx("p", { children: "Ez csak a tanul\u00E1si el\u0151rehalad\u00E1st t\u00F6rli; a be\u00E1ll\u00EDt\u00E1sok \u00E9s a mentett j\u00E1tszma megmaradnak." }), megerosites ? (_jsxs(_Fragment, { children: [_jsx("p", { role: "alert", children: "Biztosan t\u00F6rl\u00F6d a tanul\u00E1si el\u0151rehalad\u00E1st?" }), _jsx("button", { type: "button", onClick: () => {
                            torolATanulast();
                            setMegerosites(false);
                        }, children: "Igen, t\u00F6rl\u00F6m" }), _jsx("button", { type: "button", onClick: () => setMegerosites(false), children: "M\u00E9gse" })] })) : (_jsx("button", { type: "button", onClick: () => setMegerosites(true), children: "Tanul\u00E1si el\u0151rehalad\u00E1s t\u00F6rl\u00E9se" }))] }));
}
// ---------------------------------------------------------------------------
function akcioKulcsa(akcio) {
    if (akcio.kind === 'bemondas')
        return 'bemondas';
    return akcio.kind === 'utes'
        ? moveKey({ kind: 'utes', kezlapok: akcio.kezlapok, asztaliLapok: akcio.asztaliLapok })
        : moveKey({ kind: 'lerakas', kezlap: akcio.kezlap });
}
function parancsKulcsa(parancs) {
    if (parancs.type === 'bemondas')
        return 'bemondas';
    return parancs.type === 'utes'
        ? moveKey({ kind: 'utes', kezlapok: parancs.kezlapok, asztaliLapok: parancs.asztaliLapok })
        : moveKey({ kind: 'lerakas', kezlap: parancs.kezlap });
}
export function LeckeKepernyo() {
    const { leckeId } = useParams();
    const { beallitasok, jelodLeckeTeljesitve, elorehaladas } = useAlkalmazas();
    const lecke = leckeId ? leckeById(leckeId) : undefined;
    const [index, setIndex] = useState(0);
    const [allapot, setAllapot] = useState(null);
    const [kesz, setKesz] = useState(false);
    const helyzet = lecke?.helyzetek[index];
    const kezdo = useMemo(() => (helyzet ? epitsAllapotot(helyzet.allapot) : null), [helyzet]);
    if (!lecke || !helyzet || !kezdo) {
        return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Nincs ilyen lecke" }), _jsx(Link, { className: "gomb", to: "/tanulas", children: "Vissza a tanul\u00E1shoz" })] }));
    }
    const aktualis = allapot ?? kezdo;
    const elfogadottKulcsok = helyzet.elfogadottLepesek.map(akcioKulcsa);
    const onParancs = (parancs) => {
        const kulcs = parancsKulcsa(parancs);
        if (!elfogadottKulcsok.includes(kulcs)) {
            // A leckében csak a tanított lépés fogadható el; a motor validációja is lefut.
            const motor = vegrehajt(aktualis, 'ember', parancs);
            if (!motor.ok)
                return motor;
            return { ok: false, reason: 'A_LECKE_MAS_LEPEST_KER', state: aktualis };
        }
        const eredmeny = vegrehajt(aktualis, 'ember', parancs);
        if (eredmeny.ok) {
            setAllapot(eredmeny.state);
            setKesz(true);
        }
        return eredmeny;
    };
    const tovabb = () => {
        if (index + 1 < lecke.helyzetek.length) {
            setIndex(index + 1);
            setAllapot(null);
            setKesz(false);
            return;
        }
        jelodLeckeTeljesitve(lecke.id);
    };
    const teljesitve = elorehaladas.teljesitettLeckek.includes(lecke.id);
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: lecke.cim }), _jsx("p", { children: lecke.bevezeto }), _jsx("p", { className: "uzenet uzenet--info", "data-teszt": "lecke-utasitas", children: helyzet.utasitas }), _jsx(Jatekter, { state: aktualis, segitseg: beallitasok.segitseg, botGondolkodik: false, botMagyarazat: null, onParancs: onParancs, korlatozas: kesz ? null : `Tipp: ${helyzet.tipp}` }), kesz && (_jsxs("div", { className: "osszegzo", "data-teszt": "lecke-magyarazat", children: [_jsx("p", { children: helyzet.magyarazat }), teljesitve ? (_jsxs(_Fragment, { children: [_jsx("p", { "data-teszt": "lecke-teljesitve", children: "Teljes\u00EDtetted a leck\u00E9t." }), _jsx(Link, { className: "gomb kiemelt", to: "/tanulas", children: "Vissza a tanul\u00E1shoz" })] })) : (_jsx("button", { type: "button", className: "kiemelt", onClick: tovabb, children: index + 1 < lecke.helyzetek.length ? 'Következő helyzet' : 'Lecke befejezése' }))] }))] }));
}
// ---------------------------------------------------------------------------
export function Szabalyok() {
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Szab\u00E1lyv\u00E1ltozatok" }), _jsx("p", { children: "A magyar Kaszin\u00F3 j\u00E1tszhat\u00F3; a nemzetk\u00F6zi v\u00E1ltozatok ebben a kiad\u00E1sban csak ismertet\u0151k." }), _jsx("ul", { className: "valtozatlista", children: VALTOZATOK.map((v) => (_jsxs("li", { children: [_jsx(Link, { to: `/szabalyok/${v.id}`, children: v.nev }), ' ', _jsx("span", { className: `cimke cimke--${v.jatszhatosag}`, children: JATSZHATOSAG_CIMKE[v.jatszhatosag] })] }, v.id))) }), _jsx("h2", { children: "\u00D6sszehasonl\u00EDt\u00E1s" }), _jsx("div", { className: "tablazatdoboz", tabIndex: 0, role: "region", "aria-label": "\u00D6sszehasonl\u00EDt\u00F3 t\u00E1bl\u00E1zat", children: _jsxs("table", { children: [_jsx("caption", { children: "A v\u00E1ltozatok legfontosabb elt\u00E9r\u00E9sei" }), _jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "V\u00E1ltozat" }), _jsx("th", { scope: "col", children: "K\u00E9zm\u00E9ret" }), _jsx("th", { scope: "col", children: "Lap\u00E9rt\u00E9kek" }), _jsx("th", { scope: "col", children: "\u00DCt\u00E9s" }), _jsx("th", { scope: "col", children: "\u00C9p\u00EDt\u00E9s" }), _jsx("th", { scope: "col", children: "C\u00E9lpontsz\u00E1m" })] }) }), _jsx("tbody", { children: VALTOZATOK.map((v) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: v.nev }), _jsx("td", { children: v.mezok.osztas }), _jsx("td", { children: v.mezok.lapertekek }), _jsx("td", { children: v.mezok.utes }), _jsx("td", { children: v.mezok.epites }), _jsx("td", { children: v.mezok.gyozelmiFeltetel })] }, v.id))) })] }) })] }));
}
export function ValtozatReszletek() {
    const { valtozatId } = useParams();
    const valtozat = valtozatId ? valtozatById(valtozatId) : undefined;
    if (!valtozat) {
        return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Nincs ilyen ismertet\u0151" }), _jsx(Link, { className: "gomb", to: "/szabalyok", children: "Vissza" })] }));
    }
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: valtozat.nev }), _jsx("p", { className: `cimke cimke--${valtozat.jatszhatosag}`, "data-teszt": "jatszhatosag", children: JATSZHATOSAG_CIMKE[valtozat.jatszhatosag] }), _jsx("p", { children: valtozat.osszefoglalo }), valtozat.megjegyzes && _jsx("p", { className: "uzenet uzenet--info", children: valtozat.megjegyzes }), _jsxs("dl", { children: [_jsx("dt", { children: "J\u00E1t\u00E9kossz\u00E1m" }), _jsx("dd", { children: valtozat.mezok.jatekosszam }), _jsx("dt", { children: "Oszt\u00E1s" }), _jsx("dd", { children: valtozat.mezok.osztas }), _jsx("dt", { children: "Lap\u00E9rt\u00E9kek" }), _jsx("dd", { children: valtozat.mezok.lapertekek }), _jsx("dt", { children: "\u00DCt\u00E9s" }), _jsx("dd", { children: valtozat.mezok.utes }), _jsx("dt", { children: "\u00C9p\u00EDt\u00E9s" }), _jsx("dd", { children: valtozat.mezok.epites }), _jsx("dt", { children: "T\u00E1bla" }), _jsx("dd", { children: valtozat.mezok.tabla }), _jsx("dt", { children: "Pontoz\u00E1s" }), _jsx("dd", { children: valtozat.mezok.pontozas }), _jsx("dt", { children: "Gy\u0151zelmi felt\u00E9tel" }), _jsx("dd", { children: valtozat.mezok.gyozelmiFeltetel })] }), _jsx("h2", { children: "Forr\u00E1sok" }), _jsx("ul", { children: valtozat.forrasok.map((f) => (_jsx("li", { children: _jsx("a", { href: f.hely, rel: "noreferrer noopener", target: "_blank", children: f.cim }) }, f.hely))) }), valtozat.jatszhatosag === 'jatszhato' ? (_jsx(Link, { className: "gomb kiemelt", to: "/uj-jatek", children: "\u00DAj magyar j\u00E1tszma" })) : (_jsx("p", { "data-teszt": "nem-jatszhato", children: "Ez a v\u00E1ltozat ebben a kiad\u00E1sban nem j\u00E1tszhat\u00F3, csak ismertet\u0151." }))] }));
}
// ---------------------------------------------------------------------------
export function BeallitasokKepernyo() {
    const { beallitasok, allitsdProfilt, allitsdBotSzintet, allitsdSegitseget, torolMindenHelyiAdatot, jatszma, } = useAlkalmazas();
    const [megerosites, setMegerosites] = useState(false);
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Be\u00E1ll\u00EDt\u00E1sok" }), _jsxs("fieldset", { children: [_jsx("legend", { children: "Seg\u00EDts\u00E9g" }), _jsxs("label", { className: "kapcsolo", children: [_jsx("input", { type: "checkbox", checked: beallitasok.segitseg, onChange: (e) => allitsdSegitseget(e.target.checked) }), "Seg\u00EDts\u00E9g bekapcsolva"] }), _jsx("p", { className: "sugo", children: "Alap\u00E9rtelmez\u00E9sben bekapcsolva; j\u00E1t\u00E9k k\u00F6zben b\u00E1rmikor \u00E1t\u00E1ll\u00EDthat\u00F3, \u00E9s nem f\u00FCgg a g\u00E9pi neh\u00E9zs\u00E9gi szintt\u0151l." })] }), _jsxs("fieldset", { children: [_jsx("legend", { children: "Pontoz\u00E1si profil" }), Object.keys(PROFILOK).map((id) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: "profil-beallitas", value: id, checked: beallitasok.profil === id, onChange: () => allitsdProfilt(id) }), PROFILOK[id].nev] }, id))), jatszma && jatszma.fazis !== 'jatszma-vege' && (_jsxs("p", { className: "sugo", children: ["A fut\u00F3 j\u00E1tszma profilja (", jatszma.profil, ") nem m\u00F3dosul; a v\u00E1laszt\u00E1s az \u00FAj j\u00E1tszm\u00E1ra \u00E9rv\u00E9nyes."] }))] }), _jsxs("fieldset", { children: [_jsx("legend", { children: "G\u00E9pi ellenf\u00E9l szintje" }), ['oktato', 'normal'].map((szint) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: "szint-beallitas", value: szint, checked: beallitasok.botSzint === szint, onChange: () => allitsdBotSzintet(szint) }), szint === 'oktato' ? 'Oktató' : 'Normál'] }, szint)))] }), _jsx("h2", { children: "Helyi adatok" }), _jsx("p", { children: "Minden adat a k\u00E9sz\u00FCl\u00E9keden marad: nincs fi\u00F3k, szerver \u00E9s analitika. Itt minden helyi adat t\u00F6r\u00F6lhet\u0151." }), megerosites ? (_jsxs(_Fragment, { children: [_jsx("p", { role: "alert", children: "Biztosan t\u00F6r\u00F6lsz minden helyi adatot: az akt\u00EDv ment\u00E9st, a be\u00E1ll\u00EDt\u00E1sokat, a tanul\u00E1si el\u0151rehalad\u00E1st \u00E9s a helyi eredm\u00E9nyeket?" }), _jsx("button", { type: "button", onClick: () => {
                            torolMindenHelyiAdatot();
                            setMegerosites(false);
                        }, children: "Igen, t\u00F6rl\u00F6m" }), _jsx("button", { type: "button", onClick: () => setMegerosites(false), children: "M\u00E9gse" })] })) : (_jsx("button", { type: "button", onClick: () => setMegerosites(true), children: "Minden helyi adat t\u00F6rl\u00E9se" }))] }));
}
/** Tesztekhez és fejlesztéshez: determinisztikus botdöntés előnézete. */
export function botElonezet(state, szint) {
    return botLepes(keszitsNezetet(state, 'gep'), {
        szint,
        random: seededRandom(1),
        segitseg: false,
    });
}
