/** Tesztsegéd: az alkalmazás renderelése determinisztikus tárolóval és véletlenforrással. */
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../ui/App';
import { seededRandom } from '../domain';
import { keszitsTarolokat, memoriaTar } from '../persistence';
import type { Tarolok } from '../persistence';

export interface RenderOpciok {
  utvonal?: string;
  seed?: number;
  tarolok?: Tarolok;
}

export function rendereldAzAlkalmazast({
  utvonal = '/',
  seed = 42,
  tarolok = keszitsTarolokat(memoriaTar()),
}: RenderOpciok = {}) {
  const eredmeny = render(
    <MemoryRouter initialEntries={[utvonal]}>
      <App tarolok={tarolok} random={seededRandom(seed)} />
    </MemoryRouter>,
  );
  return { ...eredmeny, tarolok };
}
