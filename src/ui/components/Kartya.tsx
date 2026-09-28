/**
 * Hozzáférhető kártyakomponens — QA "Képernyőolvasós azonosíthatóság",
 * `offline-mobile-pwa` · "Akadálymentes kártyaazonosítás".
 *
 * A lap magyar néven azonosítható, billentyűzettel működik, és az állapotát nem csak
 * szín jelzi: keret, jelölő ikon és szöveges állapot is.
 */

import type { Card } from '../../domain';
import { cardName, cardShortLabel } from '../../domain';

export type KartyaAllapot = 'alap' | 'szabalyos' | 'kivalasztva' | 'ajanlott';

export interface KartyaProps {
  readonly lap: Card;
  readonly allapot?: KartyaAllapot;
  readonly hatlap?: boolean;
  readonly letiltva?: boolean;
  readonly meret?: 'kicsi' | 'normal';
  readonly onValaszt?: (lap: Card) => void;
  readonly leirasToldalek?: string;
}

const ALLAPOT_SZOVEG: Record<KartyaAllapot, string> = {
  alap: '',
  szabalyos: 'legal move',
  kivalasztva: 'selected',
  ajanlott: 'recommended',
};

const ALLAPOT_JEL: Record<KartyaAllapot, string> = {
  alap: '',
  szabalyos: '•',
  kivalasztva: '✓',
  ajanlott: '★',
};

export function kartyaKep(lap: Card): string {
  return `${import.meta.env.BASE_URL}kartyak/${lap.id}.svg`;
}

export function hatlapKep(): string {
  return `${import.meta.env.BASE_URL}kartyak/hatlap.svg`;
}

/**
 * Magyar sarokindex (B, D, K, Á…) a képi lap angol indexe fölött: így a lap
 * a magyar jelölésével olvasható.
 */
function KartyaIndex({ lap }: { readonly lap: Card }) {
  const felirat = cardShortLabel(lap);
  const szin = lap.suit === 'kor' || lap.suit === 'karo' ? 'piros' : 'fekete';
  return (['fent', 'lent'] as const).map((hely) => (
    <span
      key={hely}
      className={`kartya__index kartya__index--${hely} kartya__index--${szin}`}
      aria-hidden="true"
    >
      <span className="kartya__ertek">{felirat.slice(0, -1)}</span>
      <span className="kartya__szin">{felirat.slice(-1)}</span>
    </span>
  ));
}

export function Kartya({
  lap,
  allapot = 'alap',
  hatlap = false,
  letiltva = false,
  meret = 'normal',
  onValaszt,
  leirasToldalek,
}: KartyaProps) {
  const nev = hatlap ? 'face-down card' : cardName(lap);
  const allapotSzo = ALLAPOT_SZOVEG[allapot];
  const cimke = [nev, allapotSzo, leirasToldalek].filter(Boolean).join(', ');
  const osztalyok = [
    'kartya',
    `kartya--${meret}`,
    `kartya--${allapot}`,
    hatlap ? 'kartya--hatlap' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (!onValaszt) {
    return (
      <span className={osztalyok} role="img" aria-label={cimke} data-lap={lap.id}>
        <img src={hatlap ? hatlapKep() : kartyaKep(lap)} alt="" aria-hidden="true" />
        <span className="kartya__jel" aria-hidden="true">
          {ALLAPOT_JEL[allapot]}
        </span>
        {!hatlap && <KartyaIndex lap={lap} />}
      </span>
    );
  }

  return (
    <button
      type="button"
      className={osztalyok}
      aria-label={cimke}
      aria-pressed={allapot === 'kivalasztva'}
      disabled={letiltva}
      data-lap={lap.id}
      onClick={() => onValaszt(lap)}
    >
      <img src={hatlap ? hatlapKep() : kartyaKep(lap)} alt="" aria-hidden="true" />
      <span className="kartya__jel" aria-hidden="true">
        {ALLAPOT_JEL[allapot]}
      </span>
      {!hatlap && <KartyaIndex lap={lap} />}
    </button>
  );
}
