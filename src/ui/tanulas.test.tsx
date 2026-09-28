import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { keszitsTarolokat, memoriaTar } from '../persistence';
import { rendereldAzAlkalmazast } from '../test/render';

describe('Vezetett leckék a felületen (tasks 6.8)', () => {
  it('kezdetben csak az első lecke érhető el', () => {
    rendereldAzAlkalmazast({ utvonal: '/tanulas' });
    expect(screen.getByRole('link', { name: /Card values — available/ })).toBeInTheDocument();
    expect(screen.getByText(/Capturing with one card — locked/)).toBeInTheDocument();
  });

  it('egy lecke teljesítése feloldja a következőt, és a visszatérés után is megmarad', async () => {
    const u = userEvent.setup();
    const tar = memoriaTar();
    rendereldAzAlkalmazast({ utvonal: '/tanulas/lapertekek', tarolok: keszitsTarolokat(tar) });

    // 1. helyzet: bubival az 5-ös és a 6-os.
    expect(screen.getByTestId('lecke-utasitas')).toHaveTextContent('with the jack');
    await u.click(screen.getByRole('button', { name: /^jack of hearts/ }));
    await u.click(screen.getByRole('button', { name: /^five of spades/ }));
    await u.click(screen.getByRole('button', { name: /^six of clubs/ }));
    await u.click(screen.getByRole('button', { name: 'Capture' }));

    expect(await screen.findByTestId('lecke-magyarazat')).toHaveTextContent('5 + 6 = 11');
    await u.click(screen.getByRole('button', { name: 'Next situation' }));

    // 2. helyzet: királlyal a 8-as és az 5-ös.
    expect(screen.getByTestId('lecke-utasitas')).toHaveTextContent('with the king');
    await u.click(screen.getByRole('button', { name: /^king of clubs/ }));
    await u.click(screen.getByRole('button', { name: /^eight of diamonds/ }));
    await u.click(screen.getByRole('button', { name: /^five of hearts/ }));
    await u.click(screen.getByRole('button', { name: 'Capture' }));
    await u.click(await screen.findByRole('button', { name: 'Finish lesson' }));

    expect(await screen.findByTestId('lecke-teljesitve')).toBeInTheDocument();

    // A következő lecke feloldva, és a haladás mentve.
    await u.click(screen.getByRole('link', { name: 'Back to lessons' }));
    expect(screen.getByRole('link', { name: /Card values — completed/ })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Capturing with one card — available/ }),
    ).toBeInTheDocument();

    const mentett = keszitsTarolokat(tar).tanulas.olvas();
    expect(mentett.status === 'ok' && mentett.adat.teljesitettLeckek).toContain('lapertekek');
  });

  it('a leckében a nem tanított lépést elutasítja, de a szabálytalant is megmagyarázza', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/tanulas/lapertekek' });

    // Szabálytalan: a bubi (11) nem viszi el a királyt (13).
    await u.click(screen.getByRole('button', { name: /^jack of hearts/ }));
    await u.click(screen.getByRole('button', { name: /^king of diamonds/ }));
    await u.click(screen.getByRole('button', { name: 'Capture' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/The two sums must match/);
  });

  it('a tanulási előrehaladás külön, megerősítéssel törölhető', async () => {
    const u = userEvent.setup();
    const tar = memoriaTar();
    const tarolok = keszitsTarolokat(tar);
    tarolok.tanulas.ir({
      verzio: 1,
      teljesitettLeckek: ['lapertekek'],
      igenybeVettSegitsegek: 2,
      segitsegNelkulBefejezettJatszmak: 1,
    });
    rendereldAzAlkalmazast({ utvonal: '/tanulas', tarolok });

    expect(screen.getByRole('link', { name: /Card values — completed/ })).toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: 'Clear lesson progress' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Are you sure/);
    await u.click(screen.getByRole('button', { name: 'Yes, clear it' }));

    expect(screen.getByRole('link', { name: /Card values — available/ })).toBeInTheDocument();
    expect(tarolok.tanulas.olvas().status).toBe('nincs');
  });

  it('a bemondás leckéje a „Kint vagyok” művelettel teljesíthető', async () => {
    const u = userEvent.setup();
    rendereldAzAlkalmazast({ utvonal: '/tanulas/bemondas' });
    await u.click(screen.getByRole('button', { name: "I'm out" }));
    expect(await screen.findByTestId('lecke-magyarazat')).toHaveTextContent('11 secured points');
  });
});
