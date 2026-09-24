import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { epitsAllapotot, fullDeck } from '../domain';
import { keszitsTarolokat, memoriaTar } from '../persistence';
import { rendereldAzAlkalmazast } from '../test/render';
function tarolokAllapottal(leiras) {
    const tarolok = keszitsTarolokat(memoriaTar());
    tarolok.jatszma.ir(epitsAllapotot(leiras));
    return tarolok;
}
const ALAP = {
    kezek: { ember: ['K9', 'P2', 'T7'], gep: ['R13', 'K4', 'T3'] },
    asztal: ['R9', 'T5'],
    soronLevo: 'ember',
};
const lapGomb = (nev) => screen.getByRole('button', { name: nev });
describe('Játékfolyam a felületen (tasks 6.4, 6.5)', () => {
    const felhasznalo = () => userEvent.setup();
    it('kijelölés után az ütés végrehajtható', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(lapGomb(/^kőr kilences/));
        await u.click(lapGomb(/^káró kilences/));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        expect(screen.queryByRole('button', { name: /^kőr kilences/ })).toBeNull();
        expect(screen.getByText(/A gép gondolkodik/)).toBeInTheDocument();
    });
    it('elutasított lépésnél magyar magyarázatot ad, és az állapot változatlan marad', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(lapGomb(/^treff hetes/));
        await u.click(lapGomb(/^treff ötös/));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        const hiba = await screen.findByRole('alert');
        expect(hiba).toHaveTextContent(/A két összegnek egyeznie kell/);
        expect(hiba).toHaveTextContent(/7/);
        // A lapok a helyükön maradtak.
        expect(lapGomb(/^treff hetes/)).toBeInTheDocument();
        expect(lapGomb(/^treff ötös/)).toBeInTheDocument();
    });
    it('kötelező ütésnél a lerakást elutasítja és a szabályt magyarázza', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(lapGomb(/^treff hetes/));
        await u.click(screen.getByRole('button', { name: 'Lerakás' }));
        expect(await screen.findByRole('alert')).toHaveTextContent(/Ütés kötelező/);
    });
    it('a bot köre ütemezetten fut, közben a játékos nem léphet', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(lapGomb(/^kőr kilences/));
        await u.click(lapGomb(/^káró kilences/));
        await u.click(screen.getByRole('button', { name: 'Ütés' }));
        // A felület nem blokkol: a gondolkodás alatt is renderelt, de a lapok le vannak tiltva.
        expect(screen.getByText(/A gép gondolkodik/)).toBeInTheDocument();
        expect(lapGomb(/^pikk kettes/)).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Ütés' })).toBeDisabled();
        await waitFor(() => expect(screen.getByText(/Te következel/)).toBeInTheDocument(), {
            timeout: 3000,
        });
        expect(lapGomb(/^pikk kettes/)).toBeEnabled();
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
        expect(magyarazat).toHaveTextContent(/összege/);
        // Kikapcsolt segítségnél eltűnik.
        await u.click(screen.getByRole('checkbox', { name: /Segítség/ }));
        await waitFor(() => expect(screen.queryByTestId('bot-magyarazat')).toBeNull());
    });
});
describe('Segítség és bemondás (tasks 6.4, 6.7)', () => {
    const felhasznalo = () => userEvent.setup();
    it('bekapcsolt segítségnél a szabályos kézlapok meg vannak jelölve', async () => {
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        expect(screen.getByRole('button', { name: /kőr kilences, szabályos lépés/ })).toBeInTheDocument();
    });
    it('a segítség játék közben kikapcsolható és visszakapcsolható, a játszma állapota változatlan', async () => {
        const u = felhasznalo();
        const tarolok = tarolokAllapottal(ALAP);
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok });
        const kapcsolo = screen.getByRole('checkbox', { name: /Segítség/ });
        await u.click(kapcsolo);
        expect(screen.queryByRole('button', { name: /szabályos lépés/ })).toBeNull();
        expect(screen.getByRole('button', { name: /^kőr kilences$/ })).toBeInTheDocument();
        // A játszma megszakítás nélkül folytatódik.
        expect(screen.getByText(/Te következel/)).toBeInTheDocument();
        await u.click(kapcsolo);
        expect(screen.getByRole('button', { name: /kőr kilences, szabályos lépés/ })).toBeInTheDocument();
    });
    it('a segítség panel összegmagyarázatot ad a kijelöléshez', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(lapGomb(/^kőr kilences/));
        await u.click(screen.getByRole('button', { name: 'Segítség' }));
        const panel = await screen.findByTestId('segitseg-panel');
        expect(panel).toHaveTextContent(/kőr kilences \(9\) = 9/);
        expect(panel).toHaveTextContent(/káró kilences \(9\) = 9/);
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
        await u.click(screen.getByRole('button', { name: 'Kint vagyok' }));
        expect(await screen.findByTestId('jatszma-osszegzo')).toHaveTextContent(/Győztes: Te/);
    });
    it('korai bemondásra magyarázat jön, büntetés nélkül', async () => {
        const u = felhasznalo();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(ALAP) });
        await u.click(screen.getByRole('button', { name: 'Kint vagyok' }));
        const hiba = await screen.findByRole('alert');
        expect(hiba).toHaveTextContent(/Még nincs meg a 11 biztos pont/);
        expect(hiba).toHaveTextContent(/nem jár következménnyel/);
        // A játszma folytatódik.
        expect(screen.getByText(/Te következel/)).toBeInTheDocument();
    });
});
describe('Leosztás- és játszmaösszegző (tasks 6.6)', () => {
    const vegallapot = (profil) => {
        const emberGyujtott = ['P1', 'K1', 'R10', 'P2', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'];
        const hasznalt = new Set([...emberGyujtott, 'P3', 'K13', 'T12']);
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
    it.each(['3+1', '2+2'])('tételes pontbontást mutat a(z) %s profilban', async (profil) => {
        const u = userEvent.setup();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(vegallapot(profil)) });
        await u.click(lapGomb(/^pikk hármas/));
        await u.click(screen.getByRole('button', { name: 'Lerakás' }));
        const osszegzo = await screen.findByTestId('leosztas-osszegzo');
        expect(osszegzo).toHaveTextContent('Kártyatöbbség');
        expect(osszegzo).toHaveTextContent('Pikktöbbség');
        expect(osszegzo).toHaveTextContent('Káró 10');
        expect(osszegzo).toHaveTextContent('Pikk 2');
        expect(osszegzo).toHaveTextContent('Ászok');
        expect(osszegzo).toHaveTextContent('Táblák');
        expect(within(osszegzo).getByRole('button', { name: 'Következő leosztás' })).toBeEnabled();
    });
    it('a következő leosztás új lapokkal indul, a játszmapontok megmaradnak', async () => {
        const u = userEvent.setup();
        rendereldAzAlkalmazast({ utvonal: '/jatek', tarolok: tarolokAllapottal(vegallapot('3+1')) });
        await u.click(lapGomb(/^pikk hármas/));
        await u.click(screen.getByRole('button', { name: 'Lerakás' }));
        await u.click(await screen.findByRole('button', { name: 'Következő leosztás' }));
        expect(await screen.findByText(/2\. leosztás/)).toBeInTheDocument();
        expect(screen.queryByTestId('leosztas-osszegzo')).toBeNull();
    });
});
