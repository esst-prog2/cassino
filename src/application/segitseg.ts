/**
 * A kapcsolható segítség logikája — BR "A bekapcsolt és a kikapcsolt segítség különbsége",
 * `guided-learning` · "Szabályos lépések felfedezése".
 *
 * Bekapcsolt segítségnél a rendszer a szabálymotor `legalMoves` kimenetéből fokozatosan
 * fed fel: előbb a szabályos kézlapokat, majd a kijelöléshez tartozó asztali kombinációkat.
 * Kikapcsolt segítségnél semmit nem fed fel. A rendszer soha nem lép a játékos helyett.
 */

import type { CardId, GameState, Move, PlayerId } from '../domain';
import { cardById, cardName, sumValues, szabalyosLepesek } from '../domain';

export interface AsztaliAjanlat {
  readonly asztaliLapok: readonly CardId[];
  readonly osszeg: number;
  readonly magyarazat: string;
}

export interface SegitsegNezet {
  readonly aktiv: boolean;
  /** Azok a kézlapok, amelyekkel legalább egy szabályos ütés képezhető. */
  readonly szabalyosKezlapok: readonly CardId[];
  /** A jelenlegi kézlap-kijelöléshez tartozó szabályos asztali készletek. */
  readonly ajanlatok: readonly AsztaliAjanlat[];
  /** Nincs egyetlen ütés sem: lerakni kell. */
  readonly csakLerakas: boolean;
  /** A kijelölt kézlapok összegének magyarázata, ha van kijelölés. */
  readonly osszegMagyarazat: string | null;
  readonly szabalySzoveg: string | null;
}

const URES: SegitsegNezet = {
  aktiv: false,
  szabalyosKezlapok: [],
  ajanlatok: [],
  csakLerakas: false,
  osszegMagyarazat: null,
  szabalySzoveg: null,
};

function osszegSzoveg(ids: readonly CardId[]): string {
  const lapok = ids.map(cardById);
  const tagok = lapok.map((l) => `${cardName(l)} (${l.value})`).join(' + ');
  return `${tagok} = ${sumValues(lapok)}`;
}

function azonosHalmaz(a: readonly CardId[], b: readonly CardId[]): boolean {
  if (a.length !== b.length) return false;
  const halmaz = new Set(a);
  return b.every((id) => halmaz.has(id));
}

/**
 * @param segitseg a segítség kapcsolójának állása; kikapcsolva üres nézetet ad
 */
export function segitsegNezet(
  state: GameState,
  jatekos: PlayerId,
  kivalasztottKezlapok: readonly CardId[],
  segitseg: boolean,
): SegitsegNezet {
  if (!segitseg) return URES;
  const lepesek = szabalyosLepesek(state, jatekos);
  if (lepesek.length === 0) return { ...URES, aktiv: true };

  const utesek = lepesek.filter((m): m is Extract<Move, { kind: 'utes' }> => m.kind === 'utes');
  const csakLerakas = utesek.length === 0;

  const szabalyosKezlapok = new Set<CardId>();
  for (const m of utesek) m.kezlapok.forEach((id) => szabalyosKezlapok.add(id));

  const ajanlatok: AsztaliAjanlat[] =
    kivalasztottKezlapok.length === 0
      ? []
      : utesek
          .filter((m) => azonosHalmaz(m.kezlapok, kivalasztottKezlapok))
          .map((m) => ({
            asztaliLapok: m.asztaliLapok,
            osszeg: sumValues(m.asztaliLapok.map(cardById)),
            magyarazat: `${osszegSzoveg(m.asztaliLapok)} — exactly the sum of your hand cards.`,
          }));

  return {
    aktiv: true,
    szabalyosKezlapok: [...szabalyosKezlapok],
    ajanlatok,
    csakLerakas,
    osszegMagyarazat: kivalasztottKezlapok.length > 0 ? osszegSzoveg(kivalasztottKezlapok) : null,
    szabalySzoveg: csakLerakas
      ? 'You have no legal capture, so you must lay down exactly one card on the table.'
      : 'You have a legal capture, so you must capture. You cannot lay down a card now.',
  };
}
