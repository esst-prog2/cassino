/**
 * Mobil-first alkalmazáshéj: útvonalak, navigáció és a frissítési jelzés.
 */

import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AlkalmazasProvider } from './allapot';
import type { AlkalmazasProviderProps } from './allapot';
import { Jatek } from './screens/Jatek';
import {
  BeallitasokKepernyo,
  Kezdolap,
  LeckeKepernyo,
  Szabalyok,
  Tanulas,
  UjJatek,
  ValtozatReszletek,
} from './screens/tobbi';
import { FrissitesJelzes } from './components/FrissitesJelzes';

function Fejlec() {
  const hely = useLocation();
  const kezdolapon = hely.pathname === '/';
  return (
    <header className="fejlec">
      {!kezdolapon && (
        <Link className="vissza" to="/">
          ← Kezdőoldal
        </Link>
      )}
      <span className="fejlec__cim">Magyar Kaszinó</span>
    </header>
  );
}

function NincsIlyenOldal() {
  return (
    <section className="lap">
      <h1>Nincs ilyen oldal</h1>
      <Link className="gomb" to="/">
        Vissza a kezdőoldalra
      </Link>
    </section>
  );
}

export type AppProps = Omit<AlkalmazasProviderProps, 'children'>;

export function App(props: AppProps) {
  return (
    <AlkalmazasProvider {...props}>
      <a className="atugras" href="#fotartalom">
        Ugrás a tartalomra
      </a>
      <Fejlec />
      <main id="fotartalom">
        <Routes>
          <Route path="/" element={<Kezdolap />} />
          <Route path="/tanulas" element={<Tanulas />} />
          <Route path="/tanulas/:leckeId" element={<LeckeKepernyo />} />
          <Route path="/uj-jatek" element={<UjJatek />} />
          <Route path="/jatek" element={<Jatek />} />
          <Route path="/szabalyok" element={<Szabalyok />} />
          <Route path="/szabalyok/:valtozatId" element={<ValtozatReszletek />} />
          <Route path="/beallitasok" element={<BeallitasokKepernyo />} />
          <Route path="*" element={<NincsIlyenOldal />} />
        </Routes>
      </main>
      <FrissitesJelzes />
    </AlkalmazasProvider>
  );
}
