/**
 * Frissítés-elérhető és offline-kész visszajelzés a service workerből —
 * SM "Az alkalmazáshéj telepítési és offline állapotai".
 *
 * A frissítés soha nem aktiválódik magától: a futó játszmát nem szakítja meg.
 * (A modell nyitva hagyja, mi történik futó játszmával a frissítéskor — lásd DECISIONS.md.)
 */

import { useRegisterSW } from 'virtual:pwa-register/react';

export function FrissitesJelzes() {
  const {
    needRefresh: [frissitesKell, setFrissitesKell],
    offlineReady: [offlineKesz, setOfflineKesz],
    updateServiceWorker,
  } = useRegisterSW({ immediate: true });

  if (!frissitesKell && !offlineKesz) return null;

  return (
    <div className="sw-jelzes" role="status" aria-live="polite">
      {frissitesKell ? (
        <>
          <span>Új verzió érhető el.</span>
          <button type="button" onClick={() => void updateServiceWorker(true)}>
            Frissítés most
          </button>
          <button type="button" onClick={() => setFrissitesKell(false)}>
            Később
          </button>
        </>
      ) : (
        <>
          <span>Az alkalmazás offline is használható.</span>
          <button type="button" onClick={() => setOfflineKesz(false)}>
            Rendben
          </button>
        </>
      )}
    </div>
  );
}
