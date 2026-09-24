import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { cardById } from '../../domain';
import { Kartya } from './Kartya';
describe('Kártyakomponens (tasks 6.2)', () => {
    it('magyar képernyőolvasó-nevet ad a lapnak', () => {
        render(_jsx(Kartya, { lap: cardById('P1') }));
        expect(screen.getByLabelText('pikk ász')).toBeInTheDocument();
        render(_jsx(Kartya, { lap: cardById('R12') }));
        expect(screen.getByLabelText('káró dáma')).toBeInTheDocument();
    });
    it('az állapotot szövegesen is közli, nem csak színnel', () => {
        const { rerender } = render(_jsx(Kartya, { lap: cardById('K9'), allapot: "kivalasztva", onValaszt: () => { } }));
        const gomb = screen.getByRole('button', { name: /kőr kilences, kiválasztva/ });
        expect(gomb).toHaveAttribute('aria-pressed', 'true');
        rerender(_jsx(Kartya, { lap: cardById('K9'), allapot: "szabalyos", onValaszt: () => { } }));
        expect(screen.getByRole('button', { name: /kőr kilences, szabályos lépés/ })).toHaveAttribute('aria-pressed', 'false');
    });
    it('billentyűzettel is működik', async () => {
        const felhasznalo = userEvent.setup();
        const valasztas = vi.fn();
        render(_jsx(Kartya, { lap: cardById('T5'), onValaszt: valasztas }));
        await felhasznalo.tab();
        expect(screen.getByRole('button', { name: /treff ötös/ })).toHaveFocus();
        await felhasznalo.keyboard('{Enter}');
        expect(valasztas).toHaveBeenCalledWith(cardById('T5'));
        await felhasznalo.keyboard(' ');
        expect(valasztas).toHaveBeenCalledTimes(2);
    });
    it('kattintásra a lapot adja vissza', async () => {
        const felhasznalo = userEvent.setup();
        const valasztas = vi.fn();
        render(_jsx(Kartya, { lap: cardById('K11'), onValaszt: valasztas }));
        await felhasznalo.click(screen.getByRole('button', { name: /kőr bubi/ }));
        expect(valasztas).toHaveBeenCalledWith(cardById('K11'));
    });
    it('választás nélkül nem gomb, hanem képként azonosítható', () => {
        render(_jsx(Kartya, { lap: cardById('P13') }));
        expect(screen.queryByRole('button')).toBeNull();
        expect(screen.getByRole('img', { name: 'pikk király' })).toBeInTheDocument();
    });
    it('a lefordított lapot nem azonosítja', () => {
        render(_jsx(Kartya, { lap: cardById('P13'), hatlap: true }));
        expect(screen.getByRole('img', { name: 'lefordított lap' })).toBeInTheDocument();
        expect(screen.queryByLabelText(/pikk király/)).toBeNull();
    });
    it('letiltott lap nem választható', () => {
        render(_jsx(Kartya, { lap: cardById('P4'), onValaszt: () => { }, letiltva: true }));
        expect(screen.getByRole('button', { name: /pikk négyes/ })).toBeDisabled();
    });
    it('a kép helyi útvonalról jön, külső URL nélkül', () => {
        const { container } = render(_jsx(Kartya, { lap: cardById('R10') }));
        const kep = container.querySelector('img');
        expect(kep?.getAttribute('src')).toBe('/kartyak/R10.svg');
        expect(kep?.getAttribute('src')).not.toMatch(/^https?:/);
    });
});
