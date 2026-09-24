import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { keszitsTarolokat, memoriaTar } from '../persistence';
import { rendereldAzAlkalmazast } from '../test/render';
describe('Vezetett leckék a felületen (tasks 6.8)', () => {
    it('kezdetben csak az első lecke érhető el', () => {
        rendereldAzAlkalmazast({ utvonal: '/tanulas' });
        expect(screen.getByRole('link', { name: /A lapok értéke — elérhető/ })).toBeInTheDocument();
        expect(screen.getByText(/Egylapos ütés — zárolt/)).toBeInTheDocument();
    });
    it('egy lecke teljesítése feloldja a következőt, és a visszatérés után is megmarad', async () => {
        const u = userEvent.setup();
        const tar = memoriaTar();
        rendereldAzAlkalmazast({ utvonal: '/tanulas/lapertekek', tarolok: keszitsTarolokat(tar) });
        // 1. helyzet: bubival az 5-ös és a 6-os.
        expect(screen.getByTestId('lecke-utasitas')).toHaveTextContent('bubival');
        await u.click(screen.getByRole('button', { name: /^kőr bubi/ }));
        await u.click(screen.getByRole('button', { name: /^pikk ötös/ }));
        await u.click(screen.getByRole('button', { name: /^treff hatos/ }));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        expect(await screen.findByTestId('lecke-magyarazat')).toHaveTextContent('5 + 6 = 11');
        await u.click(screen.getByRole('button', { name: 'Következő helyzet' }));
        // 2. helyzet: királlyal a 8-as és az 5-ös.
        expect(screen.getByTestId('lecke-utasitas')).toHaveTextContent('királlyal');
        await u.click(screen.getByRole('button', { name: /^treff király/ }));
        await u.click(screen.getByRole('button', { name: /^káró nyolcas/ }));
        await u.click(screen.getByRole('button', { name: /^kőr ötös/ }));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        await u.click(await screen.findByRole('button', { name: 'Lecke befejezése' }));
        expect(await screen.findByTestId('lecke-teljesitve')).toBeInTheDocument();
        // A következő lecke feloldva, és a haladás mentve.
        await u.click(screen.getByRole('link', { name: 'Vissza a tanuláshoz' }));
        expect(screen.getByRole('link', { name: /A lapok értéke — teljesítve/ })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Egylapos ütés — elérhető/ })).toBeInTheDocument();
        const mentett = keszitsTarolokat(tar).tanulas.olvas();
        expect(mentett.status === 'ok' && mentett.adat.teljesitettLeckek).toContain('lapertekek');
    });
    it('a leckében a nem tanított lépést elutasítja, de a szabálytalant is megmagyarázza', async () => {
        const u = userEvent.setup();
        rendereldAzAlkalmazast({ utvonal: '/tanulas/lapertekek' });
        // Szabálytalan: a bubi (11) nem viszi el a királyt (13).
        await u.click(screen.getByRole('button', { name: /^kőr bubi/ }));
        await u.click(screen.getByRole('button', { name: /^káró király/ }));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        expect(await screen.findByRole('alert')).toHaveTextContent(/A két összegnek egyeznie kell/);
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
        expect(screen.getByRole('link', { name: /A lapok értéke — teljesítve/ })).toBeInTheDocument();
        await u.click(screen.getByRole('button', { name: 'Tanulási előrehaladás törlése' }));
        expect(screen.getByRole('alert')).toHaveTextContent(/Biztosan törlöd/);
        await u.click(screen.getByRole('button', { name: 'Igen, törlöm' }));
        expect(screen.getByRole('link', { name: /A lapok értéke — elérhető/ })).toBeInTheDocument();
        expect(tarolok.tanulas.olvas().status).toBe('nincs');
    });
    it('a bemondás leckéje a „Kint vagyok” művelettel teljesíthető', async () => {
        const u = userEvent.setup();
        rendereldAzAlkalmazast({ utvonal: '/tanulas/bemondas' });
        await u.click(screen.getByRole('button', { name: 'Kint vagyok' }));
        expect(await screen.findByTestId('lecke-magyarazat')).toHaveTextContent('11 biztos pont');
    });
});
