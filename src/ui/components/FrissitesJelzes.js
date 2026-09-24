import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Frissítés-elérhető és offline-kész visszajelzés a service workerből —
 * SM "Az alkalmazáshéj telepítési és offline állapotai".
 *
 * A frissítés soha nem aktiválódik magától: a futó játszmát nem szakítja meg.
 * (A modell nyitva hagyja, mi történik futó játszmával a frissítéskor — lásd DECISIONS.md.)
 */
import { useRegisterSW } from 'virtual:pwa-register/react';
export function FrissitesJelzes() {
    const { needRefresh: [frissitesKell, setFrissitesKell], offlineReady: [offlineKesz, setOfflineKesz], updateServiceWorker, } = useRegisterSW({ immediate: true });
    if (!frissitesKell && !offlineKesz)
        return null;
    return (_jsx("div", { className: "sw-jelzes", role: "status", "aria-live": "polite", children: frissitesKell ? (_jsxs(_Fragment, { children: [_jsx("span", { children: "\u00DAj verzi\u00F3 \u00E9rhet\u0151 el." }), _jsx("button", { type: "button", onClick: () => void updateServiceWorker(true), children: "Friss\u00EDt\u00E9s most" }), _jsx("button", { type: "button", onClick: () => setFrissitesKell(false), children: "K\u00E9s\u0151bb" })] })) : (_jsxs(_Fragment, { children: [_jsx("span", { children: "Az alkalmaz\u00E1s offline is haszn\u00E1lhat\u00F3." }), _jsx("button", { type: "button", onClick: () => setOfflineKesz(false), children: "Rendben" })] })) }));
}
