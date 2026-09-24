import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cardName, cardShortLabel } from '../../domain';
const ALLAPOT_SZOVEG = {
    alap: '',
    szabalyos: 'szabályos lépés',
    kivalasztva: 'kiválasztva',
    ajanlott: 'ajánlott',
};
const ALLAPOT_JEL = {
    alap: '',
    szabalyos: '•',
    kivalasztva: '✓',
    ajanlott: '★',
};
export function kartyaKep(lap) {
    return `${import.meta.env.BASE_URL}kartyak/${lap.id}.svg`;
}
export function hatlapKep() {
    return `${import.meta.env.BASE_URL}kartyak/hatlap.svg`;
}
export function Kartya({ lap, allapot = 'alap', hatlap = false, letiltva = false, meret = 'normal', onValaszt, leirasToldalek, }) {
    const nev = hatlap ? 'lefordított lap' : cardName(lap);
    const allapotSzo = ALLAPOT_SZOVEG[allapot];
    const cimke = [nev, allapotSzo, leirasToldalek].filter(Boolean).join(', ');
    const osztalyok = [
        'kartya',
        `kartya--${meret}`,
        `kartya--${allapot}`,
        hatlap ? 'kartya--hatlap' : '',
    ]
        .filter(Boolean)
        .join(' ');
    if (!onValaszt) {
        return (_jsxs("span", { className: osztalyok, role: "img", "aria-label": cimke, "data-lap": lap.id, children: [_jsx("img", { src: hatlap ? hatlapKep() : kartyaKep(lap), alt: "", "aria-hidden": "true" }), _jsx("span", { className: "kartya__jel", "aria-hidden": "true", children: ALLAPOT_JEL[allapot] }), _jsx("span", { className: "kartya__felirat", "aria-hidden": "true", children: hatlap ? '' : cardShortLabel(lap) })] }));
    }
    return (_jsxs("button", { type: "button", className: osztalyok, "aria-label": cimke, "aria-pressed": allapot === 'kivalasztva', disabled: letiltva, "data-lap": lap.id, onClick: () => onValaszt(lap), children: [_jsx("img", { src: hatlap ? hatlapKep() : kartyaKep(lap), alt: "", "aria-hidden": "true" }), _jsx("span", { className: "kartya__jel", "aria-hidden": "true", children: ALLAPOT_JEL[allapot] }), _jsx("span", { className: "kartya__felirat", "aria-hidden": "true", children: hatlap ? '' : cardShortLabel(lap) })] }));
}
