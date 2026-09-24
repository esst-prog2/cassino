import { jsx as _jsx } from "react/jsx-runtime";
/** Tesztsegéd: az alkalmazás renderelése determinisztikus tárolóval és véletlenforrással. */
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../ui/App';
import { seededRandom } from '../domain';
import { keszitsTarolokat, memoriaTar } from '../persistence';
export function rendereldAzAlkalmazast({ utvonal = '/', seed = 42, tarolok = keszitsTarolokat(memoriaTar()), } = {}) {
    const eredmeny = render(_jsx(MemoryRouter, { initialEntries: [utvonal], children: _jsx(App, { tarolok: tarolok, random: seededRandom(seed) }) }));
    return { ...eredmeny, tarolok };
}
