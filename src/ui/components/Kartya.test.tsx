import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { cardById } from '../../domain';
import { Kartya } from './Kartya';

describe('Kártyakomponens (tasks 6.2)', () => {
  it('magyar képernyőolvasó-nevet ad a lapnak', () => {
    render(<Kartya lap={cardById('P1')} />);
    expect(screen.getByLabelText('ace of spades')).toBeInTheDocument();
    render(<Kartya lap={cardById('R12')} />);
    expect(screen.getByLabelText('queen of diamonds')).toBeInTheDocument();
  });

  it('az állapotot szövegesen is közli, nem csak színnel', () => {
    const { rerender } = render(
      <Kartya lap={cardById('K9')} allapot="kivalasztva" onValaszt={() => {}} />,
    );
    const gomb = screen.getByRole('button', { name: /nine of hearts, selected/ });
    expect(gomb).toHaveAttribute('aria-pressed', 'true');
    rerender(<Kartya lap={cardById('K9')} allapot="szabalyos" onValaszt={() => {}} />);
    expect(screen.getByRole('button', { name: /nine of hearts, legal move/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('billentyűzettel is működik', async () => {
    const felhasznalo = userEvent.setup();
    const valasztas = vi.fn();
    render(<Kartya lap={cardById('T5')} onValaszt={valasztas} />);
    await felhasznalo.tab();
    expect(screen.getByRole('button', { name: /five of clubs/ })).toHaveFocus();
    await felhasznalo.keyboard('{Enter}');
    expect(valasztas).toHaveBeenCalledWith(cardById('T5'));
    await felhasznalo.keyboard(' ');
    expect(valasztas).toHaveBeenCalledTimes(2);
  });

  it('kattintásra a lapot adja vissza', async () => {
    const felhasznalo = userEvent.setup();
    const valasztas = vi.fn();
    render(<Kartya lap={cardById('K11')} onValaszt={valasztas} />);
    await felhasznalo.click(screen.getByRole('button', { name: /jack of hearts/ }));
    expect(valasztas).toHaveBeenCalledWith(cardById('K11'));
  });

  it('választás nélkül nem gomb, hanem képként azonosítható', () => {
    render(<Kartya lap={cardById('P13')} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('img', { name: 'king of spades' })).toBeInTheDocument();
  });

  it('a lefordított lapot nem azonosítja', () => {
    render(<Kartya lap={cardById('P13')} hatlap />);
    expect(screen.getByRole('img', { name: 'face-down card' })).toBeInTheDocument();
    expect(screen.queryByLabelText(/king of spades/)).toBeNull();
  });

  it('letiltott lap nem választható', () => {
    render(<Kartya lap={cardById('P4')} onValaszt={() => {}} letiltva />);
    expect(screen.getByRole('button', { name: /four of spades/ })).toBeDisabled();
  });

  it('a kép helyi útvonalról jön, külső URL nélkül', () => {
    const { container } = render(<Kartya lap={cardById('R10')} />);
    const kep = container.querySelector('img');
    expect(kep?.getAttribute('src')).toBe('/kartyak/R10.svg');
    expect(kep?.getAttribute('src')).not.toMatch(/^https?:/);
  });
});
