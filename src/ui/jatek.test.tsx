import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { epitsAllapotot, fullDeck } from '../domain';
import type { AllapotLeiras, CardId } from '../domain';
import { keszitsTarolokat, memoriaTar } from '../persistence';
import { rendereldAzAlkalmazast } from '../test/render';

function tarolokAllapottal(leiras: AllapotLeiras) {
  const tarolok = keszitsTarolokat(memoriaTar());
  tarolok.jatszma.ir(epitsAllapotot(leiras));
  return tarolok;
}

const ALAP: AllapotLeiras = {
  kezek: { ember: ['K9', 'P2', 'T7'], gep: ['R13', 'K4', 'T3'] },
  asztal: ['R9', 'T5'],
  soronLevo: 'ember',
};

const lapGomb = (nev: RegExp) => screen.getByRole('button', { name: nev });

describe('Játékfolyam a felületen (tasks 6.4, 6.5)', () => {
  const felhasznalo = () => userEvent.setup();

  it('kijelölés után az ütés végrehajtható', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(lapGomb(/^nine of hearts/));
    await u.click(lapGomb(/^nine of diamonds/));
    await u.click(screen.getByRole('button', { name: 'Capture' }));

    expect(screen.queryByRole('button', { name: /^nine of hearts/ })).toBeNull();
    expect(screen.getByText(/The computer is thinking/)).toBeInTheDocument();
  });

  it('elutasított lépésnél magyar magyarázatot ad, és az állapot változatlan marad', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(lapGomb(/^seven of clubs/));
    await u.click(lapGomb(/^five of clubs/));
    await u.click(screen.getByRole('button', { name: 'Capture' }));

    const hiba = await screen.findByRole('alert');
    expect(hiba).toHaveTextContent(/The two sums must match/);
    expect(hiba).toHaveTextContent(/7/);
    // A lapok a helyükön maradtak.
    expect(lapGomb(/^seven of clubs/)).toBeInTheDocument();
    expect(lapGomb(/^five of clubs/)).toBeInTheDocument();
  });

  it('kötelező ütésnél a lerakást elutasítja és a szabályt magyarázza', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(lapGomb(/^seven of clubs/));
    await u.click(screen.getByRole('button', { name: 'Lay down' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/You must capture/);
  });

  it('a bot köre ütemezetten fut, közben a játékos nem léphet', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(lapGomb(/^nine of hearts/));
    await u.click(lapGomb(/^nine of diamonds/));
    await u.click(screen.getByRole('button', { name: 'Capture' }));

    // A felület nem blokkol: a gondolkodás alatt is renderelt, de a lapok le vannak tiltva.
    expect(screen.getByText(/The computer is thinking/)).toBeInTheDocument();
    expect(lapGomb(/^two of spades/)).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Capture' })).toBeDisabled();

    await waitFor(() => expect(screen.getByText(/Your turn/)).toBeInTheDocument(), {
      timeout: 3000,
    });
    expect(lapGomb(/^two of spades/)).toBeEnabled();
  });

  it('az oktató bot magyarázata csak bekapcsolt segítséggel jelenik meg', async () => {
    const u = felhasznalo();
    // A gép következik, és van ütése: kőr négyessel elviszi a treff négyest.
    const tarolok = tarolokAllapottal({
      kezek: { ember: ['K9'], gep: ['K4', 'T3'] },
      asztal: ['T4', 'R8'],
      soronLevo: 'gep',
    });
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok });

    const magyarazat = await screen.findByTestId('bot-magyarazat', {}, { timeout: 3000 });
    expect(magyarazat).toHaveTextContent(/add up to/);

    // Kikapcsolt segítségnél eltűnik.
    await u.click(screen.getByRole('checkbox', { name: /Help/ }));
    await waitFor(() => expect(screen.queryByTestId('bot-magyarazat')).toBeNull());
  });
});

describe('Segítség és bemondás (tasks 6.4, 6.7)', () => {
  const felhasznalo = () => userEvent.setup();

  it('bekapcsolt segítségnél a szabályos kézlapok meg vannak jelölve', async () => {
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
    expect(screen.getByRole('button', { name: /nine of hearts, legal move/ })).toBeInTheDocument();
  });

  it('a segítség játék közben kikapcsolható és visszakapcsolható, a játszma állapota változatlan', async () => {
    const u = felhasznalo();
    const tarolok = tarolokAllapottal(ALAP);
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok });

    const kapcsolo = screen.getByRole('checkbox', { name: /Help/ });
    await u.click(kapcsolo);
    expect(screen.queryByRole('button', { name: /legal move/ })).toBeNull();
    expect(screen.getByRole('button', { name: /^nine of hearts$/ })).toBeInTheDocument();
    // A játszma megszakítás nélkül folytatódik.
    expect(screen.getByText(/Your turn/)).toBeInTheDocument();

    await u.click(kapcsolo);
    expect(screen.getByRole('button', { name: /nine of hearts, legal move/ })).toBeInTheDocument();
  });

  it('a segítség panel összegmagyarázatot ad a kijelöléshez', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(lapGomb(/^nine of hearts/));
    await u.click(screen.getByRole('button', { name: 'Help' }));
    const panel = await screen.findByTestId('segitseg-panel');
    expect(panel).toHaveTextContent(/nine of hearts \(9\) = 9/);
    expect(panel).toHaveTextContent(/nine of diamonds \(9\) = 9/);
  });

  it('11 biztos pontnál jelzi és engedi a bemondást', async () => {
    const u = felhasznalo();
    const tarolok = tarolokAllapottal({
      kezek: { ember: ['K5'], gep: ['T5'] },
      asztal: ['K7'],
      gyujtott: { ember: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'], gep: [] },
      tablak: { ember: 4 },
      soronLevo: 'ember',
    });
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok });

    expect(screen.getByTestId('bemondas-jelzes')).toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: "I'm out" }));
    expect(await screen.findByTestId('jatszma-osszegzo')).toHaveTextContent(/Winner: You/);
  });

  it('korai bemondásra magyarázat jön, büntetés nélkül', async () => {
    const u = felhasznalo();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });

    await u.click(screen.getByRole('button', { name: "I'm out" }));
    const hiba = await screen.findByRole('alert');
    expect(hiba).toHaveTextContent(/You don't have 11 secured points yet/);
    expect(hiba).toHaveTextContent(/has no penalty/);
    // A játszma folytatódik.
    expect(screen.getByText(/Your turn/)).toBeInTheDocument();
  });
});

describe('Leosztás- és játszmaösszegző (tasks 6.6)', () => {
  const vegallapot = (profil: '3+1' | '2+2'): AllapotLeiras => {
    const emberGyujtott: CardId[] = ['P1', 'K1', 'R10', 'P2', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'];
    const hasznalt = new Set<CardId>([...emberGyujtott, 'P3', 'K13', 'T12']);
    const gepGyujtott = fullDeck()
      .map((c) => c.id)
      .filter((id) => !hasznalt.has(id));
    return {
      profil,
      kezek: { ember: ['P3'], gep: [] },
      asztal: ['K13', 'T12'],
      talon: 'ures',
      gyujtott: { ember: emberGyujtott, gep: gepGyujtott },
      soronLevo: 'ember',
      utolsoUto: 'ember',
      kezekFelfedve: true,
    };
  };

  it.each(['3+1', '2+2'] as const)(
    'tételes pontbontást mutat a(z) %s profilban',
    async (profil) => {
      const u = userEvent.setup();
      rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(vegallapot(profil)) });

      await u.click(lapGomb(/^three of spades/));
      await u.click(screen.getByRole('button', { name: 'Lay down' }));

      const osszegzo = await screen.findByTestId('leosztas-osszegzo');
      expect(osszegzo).toHaveTextContent('Most cards');
      expect(osszegzo).toHaveTextContent('Most spades');
      expect(osszegzo).toHaveTextContent('Ten of diamonds');
      expect(osszegzo).toHaveTextContent('Two of spades');
      expect(osszegzo).toHaveTextContent('Aces');
      expect(osszegzo).toHaveTextContent('Sweeps');
      expect(within(osszegzo).getByRole('button', { name: 'Next round' })).toBeEnabled();
    },
  );

  it('a következő leosztás új lapokkal indul, a játszmapontok megmaradnak', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(vegallapot('3+1')) });

    await u.click(lapGomb(/^three of spades/));
    await u.click(screen.getByRole('button', { name: 'Lay down' }));
    await u.click(await screen.findByRole('button', { name: 'Next round' }));

    expect(await screen.findByText(/Round 2/)).toBeInTheDocument();
    expect(screen.queryByTestId('leosztas-osszegzo')).toBeNull();
  });
});
