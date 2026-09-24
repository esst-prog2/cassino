/**
 * Játékosnézet — E "Játékosnézet", IF "A gépi ellenfél döntési bemenete".
 *
 * A teljes játékállapot megszűrt, tisztességes vetülete. Nem tartalmazza az ellenfél
 * rejtett lapjait, a talon sorrendjét, sem a korábban látott vagy elvitt lapok
 * nyilvántartását: a gép nem számol lapot (9. döntés).
 */

import type { Card, GameState, PlayerId, ProfileId } from '../domain';
import { masikJatekos, pontbontasAllapotbol } from '../domain';

export interface PontAllas {
  /** Korábbi leosztásokból hozott játszmapont. */
  readonly jatszmaPont: number;
  /** A folyó leosztásban már biztosan megszerzett pont. */
  readonly biztosPont: number;
  /** A gyűjtött lapok darabszáma — a pontállás része, nem lapnyilvántartás. */
  readonly lapszam: number;
  /** A gyűjtött pikkek darabszáma — a pikktöbbség állása. */
  readonly pikkszam: number;
  readonly tablaszam: number;
}

export interface JatekosNezet {
  readonly sajat: PlayerId;
  readonly kez: readonly Card[];
  readonly asztal: readonly Card[];
  readonly profil: ProfileId;
  readonly pontallas: { readonly sajat: PontAllas; readonly ellenfel: PontAllas };
  /** Csak a hátralévő lapok SZÁMA; a sorrend rejtett információ. */
  readonly talonMaradek: number;
  readonly ellenfelKezMeret: number;
  /** Csak a nyílt utolsó körben, amikor a kezek amúgy is nyilvánosak. */
  readonly ellenfelKez: readonly Card[] | null;
  readonly kezekFelfedve: boolean;
  readonly tablaUtaniAkcio: boolean;
}

function pontallas(state: GameState, jatekos: PlayerId): PontAllas {
  const bontas = pontbontasAllapotbol(state, false)[jatekos];
  return {
    jatszmaPont: state.jatszmaPontok[jatekos],
    biztosPont: bontas.biztos,
    lapszam: bontas.lapszam,
    pikkszam: bontas.pikkszam,
    tablaszam: bontas.tablaszam,
  };
}

export function keszitsNezetet(state: GameState, jatekos: PlayerId): JatekosNezet {
  const ellenfel = masikJatekos(jatekos);
  return {
    sajat: jatekos,
    kez: state.kezek[jatekos],
    asztal: state.asztal,
    profil: state.profil,
    pontallas: { sajat: pontallas(state, jatekos), ellenfel: pontallas(state, ellenfel) },
    talonMaradek: state.talon.length,
    ellenfelKezMeret: state.kezek[ellenfel].length,
    ellenfelKez: state.kezekFelfedve ? state.kezek[ellenfel] : null,
    kezekFelfedve: state.kezekFelfedve,
    tablaUtaniAkcio: state.fazis === 'tabla-utani-akcio',
  };
}
