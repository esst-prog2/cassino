/**
 * Mobil-first alkalmazáshéj: útvonalak, navigáció és a frissítési jelzés.
 */

import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AlkalmazasProvider, useAlkalmazas } from './allapot';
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

/** Játék közben a segítségkapcsoló a fejlécben ül, hogy a játéktér egy képernyőre férjen. */
function SegitsegKapcsolo() {
  const { beallitasok, allitsdSegitseget } = useAlkalmazas();
  return (
    <label className="kapcsolo kapcsolo--fejlec">
      <input
        type="checkbox"
        checked={beallitasok.segitseg}
        onChange={(e) => allitsdSegitseget(e.target.checked)}
      />
      Help <span className="rejtett">{beallitasok.segitseg ? 'on' : 'off'}</span>
    </label>
  );
}

function Fejlec() {
  const hely = useLocation();
  const { jatszma } = useAlkalmazas();
  const kezdolapon = hely.pathname === '/';
  const jatekban = hely.pathname === '/jatek' && jatszma !== null;
  return (
    <header className={jatekban ? 'fejlec fejlec--jatek' : 'fejlec'}>
      {!kezdolapon && (
        <Link className="vissza" to="/">
          ← Home
        </Link>
      )}
      <span className="fejlec__cim">Hungarian Casino</span>
      {jatekban && <SegitsegKapcsolo />}
    </header>
  );
}

function NincsIlyenOldal() {
  return (
    <section className="lap">
      <h1>Page not found</h1>
      <Link className="gomb" to="/">
        Back to home
      </Link>
    </section>
  );
}

export type AppProps = Omit<AlkalmazasProviderProps, 'children'>;

export function App(props: AppProps) {
  return (
    <AlkalmazasProvider {...props}>
      <a className="atugras" href="#fotartalom">
        Skip to content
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
