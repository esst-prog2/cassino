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
          <span>A new version is available.</span>
          <button type="button" onClick={() => void updateServiceWorker(true)}>
            Update now
          </button>
          <button type="button" onClick={() => setFrissitesKell(false)}>
            Later
          </button>
        </>
      ) : (
        <>
          <span>The app now works offline.</span>
          <button type="button" onClick={() => setOfflineKesz(false)}>
            Rendben
          </button>
        </>
      )}
    </div>
  );
}
