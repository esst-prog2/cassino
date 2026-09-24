import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Mobil-first alkalmazáshéj: útvonalak, navigáció és a frissítési jelzés.
 */
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AlkalmazasProvider } from './allapot';
import { Jatek } from './screens/Jatek';
import { BeallitasokKepernyo, Kezdolap, LeckeKepernyo, Szabalyok, Tanulas, UjJatek, ValtozatReszletek, } from './screens/tobbi';
import { FrissitesJelzes } from './components/FrissitesJelzes';
function Fejlec() {
    const hely = useLocation();
    const kezdolapon = hely.pathname === '/';
    return (_jsxs("header", { className: "fejlec", children: [!kezdolapon && (_jsx(Link, { className: "vissza", to: "/", children: "\u2190 Kezd\u0151oldal" })), _jsx("span", { className: "fejlec__cim", children: "Magyar Kaszin\u00F3" })] }));
}
function NincsIlyenOldal() {
    return (_jsxs("section", { className: "lap", children: [_jsx("h1", { children: "Nincs ilyen oldal" }), _jsx(Link, { className: "gomb", to: "/", children: "Vissza a kezd\u0151oldalra" })] }));
}
export function App(props) {
    return (_jsxs(AlkalmazasProvider, { ...props, children: [_jsx("a", { className: "atugras", href: "#fotartalom", children: "Ugr\u00E1s a tartalomra" }), _jsx(Fejlec, {}), _jsx("main", { id: "fotartalom", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Kezdolap, {}) }), _jsx(Route, { path: "/tanulas", element: _jsx(Tanulas, {}) }), _jsx(Route, { path: "/tanulas/:leckeId", element: _jsx(LeckeKepernyo, {}) }), _jsx(Route, { path: "/uj-jatek", element: _jsx(UjJatek, {}) }), _jsx(Route, { path: "/jatek", element: _jsx(Jatek, {}) }), _jsx(Route, { path: "/szabalyok", element: _jsx(Szabalyok, {}) }), _jsx(Route, { path: "/szabalyok/:valtozatId", element: _jsx(ValtozatReszletek, {}) }), _jsx(Route, { path: "/beallitasok", element: _jsx(BeallitasokKepernyo, {}) }), _jsx(Route, { path: "*", element: _jsx(NincsIlyenOldal, {}) })] }) }), _jsx(FrissitesJelzes, {})] }));
}
