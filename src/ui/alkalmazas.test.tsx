import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { epitsAllapotot } from '../domain';
import { keszitsTarolokat, kulcs, memoriaTar } from '../persistence';
import { rendereldAzAlkalmazast } from '../test/render';

describe('Alkalmazáshéj és navigáció (tasks 6.1)', () => {
  it('a kezdőoldal a fő útvonalakra visz', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast();
    expect(screen.getByRole('heading', { name: 'Hungarian Casino', level: 1 })).toBeInTheDocument();

    await u.click(screen.getByRole('link', { name: 'Learn' }));
    expect(screen.getByRole('heading', { name: 'Learn', level: 1 })).toBeInTheDocument();

    await u.click(screen.getByRole('link', { name: '← Home' }));
    expect(screen.getByRole('heading', { name: 'Hungarian Casino', level: 1 })).toBeInTheDocument();

    await u.click(screen.getByRole('link', { name: 'Rules' }));
    expect(screen.getByRole('heading', { name: 'Rule variants' })).toBeInTheDocument();

    await u.click(screen.getByRole('link', { name: '← Home' }));
    await u.click(screen.getByRole('link', { name: 'Settings' }));
    expect(screen.getByRole('heading', { name: 'Settings', level: 1 })).toBeInTheDocument();
  });

  it.each([
    ['/tanulas', 'Learn'],
    ['/uj-jatek', 'New game'],
    ['/szabalyok', 'Rule variants'],
    ['/beallitasok', 'Settings'],
  ])('a(z) %s útvonal közvetlenül is betölthető', (utvonal, cim) => {
    rendereldAzAlkalmazast({ utvonal });
    expect(screen.getByRole('heading', { name: cim, level: 1 })).toBeInTheDocument();
  });

  it('ismeretlen útvonalra érthető oldalt ad', () => {
    rendereldAzAlkalmazast({ utvonal: '/nincs-ilyen' });
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('a folytatás csak mentett játszma esetén jelenik meg', () => {
    const ures = rendereldAzAlkalmazast();
    expect(screen.queryByTestId('folytatas')).toBeNull();
    ures.unmount();

    const tarolok = keszitsTarolokat(memoriaTar());
    tarolok.jatszma.ir(
      epitsAllapotot({ kezek: { ember: ['K9'], gep: ['T5'] }, asztal: ['R9'], soronLevo: 'ember' }),
    );
    rendereldAzAlkalmazast({ tarolok });
    expect(screen.getByTestId('folytatas')).toBeInTheDocument();
  });
});

describe('Szabályismertetők (tasks 5.4, 6.1)', () => {
  it('a nemzetközi változat „csak ismertető”, és nem indít magyar játszmát', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/szabalyok' });
    await u.click(screen.getByRole('link', { name: 'Royal Casino' }));

    expect(screen.getByTestId('jatszhatosag')).toHaveTextContent('Reference only');
    expect(screen.getByTestId('nem-jatszhato')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'New Hungarian game' })).toBeNull();
    // Forráshivatkozás elérhető.
    expect(screen.getByRole('link', { name: /Pagat/ })).toHaveAttribute(
      'href',
      expect.stringContaining('http'),
    );
  });

  it('a magyar ismertető játszható, és jelzi a 3+1 eltérést', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/szabalyok' });
    await u.click(screen.getByRole('link', { name: 'Hungarian Casino' }));

    expect(screen.getByTestId('jatszhatosag')).toHaveTextContent('Playable');
    expect(screen.getByText(/on purpose/)).toHaveTextContent('3+2');
    expect(screen.getByRole('link', { name: 'New Hungarian game' })).toBeInTheDocument();
  });
});

describe('Beállítások és szabályprofil (tasks 6.7)', () => {
  it('a segítség alapértelmezésben be van kapcsolva', () => {
    rendereldAzAlkalmazast({ utvonal: '/beallitasok' });
    expect(screen.getByRole('checkbox', { name: /Help on/ })).toBeChecked();
  });

  it('alapértelmezésben a 3+1 profil aktív, és a szint a segítségtől független', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/beallitasok' });
    expect(screen.getByRole('radio', { name: /Classic Hungarian \(3\+1\)/ })).toBeChecked();

    await u.click(screen.getByRole('checkbox', { name: /Help on/ }));
    // A szintválasztás nem szűkül a segítség kikapcsolásával.
    expect(screen.getByRole('radio', { name: 'Tutor' })).toBeEnabled();
    expect(screen.getByRole('radio', { name: 'Normal' })).toBeEnabled();
    expect(screen.getByRole('radio', { name: 'Tutor' })).toBeChecked();
  });

  it('a profilváltás csak új játszmára hat', async () => {
    const u = userEvent.setup();
    const tarolok = keszitsTarolokat(memoriaTar());
    tarolok.jatszma.ir(
      epitsAllapotot({
        profil: '3+1',
        kezek: { ember: ['K9'], gep: ['T5'] },
        asztal: ['R9'],
        soronLevo: 'ember',
      }),
    );
    rendereldAzAlkalmazast({ utvonal: '/uj-jatek', tarolok });

    await u.click(screen.getByRole('radio', { name: /Alternative Hungarian \(2\+2\)/ }));
    expect(screen.getByTestId('profil-figyelmeztetes')).toHaveTextContent('3+1');

    // A futó játszma profilja változatlan.
    const olvasott = tarolok.jatszma.olvas();
    expect(olvasott.status === 'ok' && olvasott.adat.profil).toBe('3+1');
  });

  it('az új játszma a beállított profillal indul', async () => {
    const u = userEvent.setup();
    const tarolok = keszitsTarolokat(memoriaTar());
    rendereldAzAlkalmazast({ utvonal: '/uj-jatek', tarolok });

    await u.click(screen.getByRole('radio', { name: /Alternative Hungarian \(2\+2\)/ }));
    await u.click(screen.getByRole('button', { name: 'Start' }));

    expect(await screen.findByText(/Profile: 2\+2/)).toBeInTheDocument();
  });
});

describe('Helyi mentés a felületen (tasks 7.2)', () => {
  it('a játszma automatikusan mentődik, és újratöltés után folytatható', async () => {
    const u = userEvent.setup();
    const tar = memoriaTar();
    const tarolok = keszitsTarolokat(tar);
    tarolok.jatszma.ir(
      epitsAllapotot({
        kezek: { ember: ['K9', 'P2'], gep: ['T5', 'R3'] },
        asztal: ['R9', 'T4'],
        soronLevo: 'ember',
      }),
    );
    const elso = rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok });

    await u.click(screen.getByRole('button', { name: /^nine of hearts/ }));
    await u.click(screen.getByRole('button', { name: /^nine of diamonds/ }));
    await u.click(screen.getByRole('button', { name: 'Capture' }));
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: /^nine of hearts/ })).toBeNull(),
    );
    elso.unmount();

    // „Újratöltés”: új renderelés ugyanabból a tárból.
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: keszitsTarolokat(tar) });
    expect(screen.queryByRole('button', { name: /^nine of hearts/ })).toBeNull();
    expect(screen.getByRole('button', { name: /^two of spades/ })).toBeInTheDocument();
  });

  it('nem kompatibilis mentésről tájékoztat és új játszmát ajánl', () => {
    const tar = memoriaTar();
    tar.setItem(kulcs('jatszma'), JSON.stringify({ verzio: 42, adat: {} }));
    rendereldAzAlkalmazast({ tarolok: keszitsTarolokat(tar) });

    const riasztas = screen.getByRole('alert');
    expect(riasztas).toHaveTextContent(/cannot be loaded safely/);
    expect(riasztas).toHaveTextContent(/Start a new game/);
    expect(screen.queryByTestId('folytatas')).toBeNull();
  });

  it('minden helyi adat megerősítéssel törölhető', async () => {
    const u = userEvent.setup();
    const tar = memoriaTar();
    const tarolok = keszitsTarolokat(tar);
    tarolok.jatszma.ir(
      epitsAllapotot({ kezek: { ember: ['K9'], gep: ['T5'] }, asztal: ['R9'], soronLevo: 'ember' }),
    );
    rendereldAzAlkalmazast({ utvonal: '/beallitasok', tarolok });

    await u.click(screen.getByRole('button', { name: 'Delete all local data' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Delete all local data/);
    await u.click(screen.getByRole('button', { name: 'Yes, clear it' }));

    expect(tarolok.jatszma.olvas().status).toBe('nincs');
    expect(tarolok.beallitasok.olvas().status).toBe('nincs');
  });
});
