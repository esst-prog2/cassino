/**
 * Reszponzív játéktér: gépi kéz, talon, asztal, emberi kéz, pontállás és műveletsáv.
 *
 * Fedett specifikáció:
 * - `offline-mobile-pwa` · "Mobilos játéktér" (320 CSS-pixeltől, vízszintes görgetés nélkül).
 * - `guided-learning` · "Szabályos lépések felfedezése", "Hibák tanító visszajelzése".
 * - BR "A bekapcsolt és a kikapcsolt segítség különbsége".
 */

import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { BotMagyarazat } from '../../application';
import { segitsegNezet } from '../../application';
import type { Card, CardId, Command, CommandResult, GameState, PlayerId } from '../../domain';
import {
  bemondhato,
  cardName,
  halmozottBiztosPont,
  leosztasSzakasz,
  pontbontasAllapotbol,
  sumValues,
} from '../../domain';
import { SZAKASZ_SZOVEG, elutasitasSzovege } from '../../content/szovegek';
import { Kartya } from './Kartya';

export interface JatekterProps {
  readonly state: GameState;
  readonly segitseg: boolean;
  readonly botGondolkodik: boolean;
  readonly botMagyarazat: BotMagyarazat | null;
  readonly onParancs: (parancs: Command) => CommandResult | null;
  readonly onSegitsegKeres?: () => void;
  /** Leckében: csak ezek a lépések fogadhatók el. */
  readonly korlatozas?: string | null;
}

const lapok = (n: number) => `${n} card${n === 1 ? '' : 's'}`;

function pontSzoveg(state: GameState, jatekos: PlayerId): string {
  return `${state.jatszmaPontok[jatekos]} game points, ${halmozottBiztosPont(state, jatekos)} secured`;
}

export function Jatekter({
  state,
  segitseg,
  botGondolkodik,
  botMagyarazat,
  onParancs,
  onSegitsegKeres,
  korlatozas,
}: JatekterProps) {
  const [kivalasztottKez, setKivalasztottKez] = useState<CardId[]>([]);
  const [kivalasztottAsztal, setKivalasztottAsztal] = useState<CardId[]>([]);
  const [uzenet, setUzenet] = useState<string | null>(null);
  const [segitsegNyitva, setSegitsegNyitva] = useState(false);

  const emberKovetkezik =
    state.soronLevo === 'ember' && state.fazis !== 'pontozva' && state.fazis !== 'jatszma-vege';

  const segitsegAdat = useMemo(
    () => segitsegNezet(state, 'ember', kivalasztottKez, segitseg && emberKovetkezik),
    [state, kivalasztottKez, segitseg, emberKovetkezik],
  );

  const bontas = pontbontasAllapotbol(state);

  const tisztit = () => {
    setKivalasztottKez([]);
    setKivalasztottAsztal([]);
  };

  const valtKez = (lap: Card) => {
    setUzenet(null);
    setKivalasztottKez((elozo) =>
      elozo.includes(lap.id) ? elozo.filter((id) => id !== lap.id) : [...elozo, lap.id],
    );
  };

  const valtAsztal = (lap: Card) => {
    setUzenet(null);
    setKivalasztottAsztal((elozo) =>
      elozo.includes(lap.id) ? elozo.filter((id) => id !== lap.id) : [...elozo, lap.id],
    );
  };

  const kuld = (parancs: Command) => {
    const eredmeny = onParancs(parancs);
    if (!eredmeny) return;
    if (eredmeny.ok) {
      tisztit();
      setUzenet(null);
    } else {
      setUzenet(elutasitasSzovege(eredmeny.reason, eredmeny.reszletek));
    }
  };

  const kezLapok = state.kezek.ember;
  const gepKez = state.kezek.gep;
  const szakasz = leosztasSzakasz(state);

  const kivalasztottKezOsszeg = sumValues(kezLapok.filter((l) => kivalasztottKez.includes(l.id)));
  const kivalasztottAsztalOsszeg = sumValues(
    state.asztal.filter((l) => kivalasztottAsztal.includes(l.id)),
  );

  const kartyaAllapot = (id: CardId, kivalasztott: CardId[], ajanlott: boolean) => {
    if (kivalasztott.includes(id)) return 'kivalasztva' as const;
    if (ajanlott) return 'szabalyos' as const;
    return 'alap' as const;
  };

  const ajanlottAsztaliLapok = new Set<CardId>(
    segitsegAdat.ajanlatok.flatMap((a) => [...a.asztaliLapok]),
  );

  // Az asztal rácsa a lapszámhoz igazodik: kevés lapnál nagy lapok, sok lapnál több oszlop.
  const asztalLapok = state.asztal.length;
  const asztalOszlop = asztalLapok <= 3 ? 3 : asztalLapok <= 8 ? 4 : asztalLapok <= 10 ? 5 : 6;
  const asztalSor = Math.max(1, Math.ceil(asztalLapok / asztalOszlop));
  const kezOszlop = Math.max(3, kezLapok.length);

  return (
    <section className="jatekter" aria-label="Game table">
      <header className="pontsav">
        <div className="pontsav__oldal">
          <span className="pontsav__nev">Computer</span>
          <span className="pontsav__pont" aria-label={pontSzoveg(state, 'gep')}>
            {state.jatszmaPontok.gep}
          </span>
          <span className="pontsav__biztos" aria-hidden="true">
            {halmozottBiztosPont(state, 'gep')} secured
          </span>
        </div>
        <div className="pontsav__kozep">
          <details className="pontbontas">
            <summary>
              <span className="rejtett">Score breakdown: </span>
              <span>Round {state.leosztasSorszam}</span>
              <span>{SZAKASZ_SZOVEG[szakasz] ?? szakasz}</span>
              <span>Profile: {state.profil}</span>
            </summary>
            <div className="pontbontas__panel">
              {(['ember', 'gep'] as PlayerId[]).map((jatekos) => (
                <div key={jatekos}>
                  <h3>{jatekos === 'ember' ? 'You' : 'Computer'}</h3>
                  <ul>
                    {bontas[jatekos].tetelek.map((t) => (
                      <li key={t.kategoria}>
                        {t.cimke}: {t.pont} pt {t.biztos ? '(secured)' : '(not decided yet)'} —{' '}
                        {t.reszletek}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
        <div className="pontsav__oldal pontsav__oldal--te">
          <span className="pontsav__nev">You</span>
          <span className="pontsav__pont" aria-label={pontSzoveg(state, 'ember')}>
            {state.jatszmaPontok.ember}
          </span>
          <span className="pontsav__biztos" aria-hidden="true">
            {halmozottBiztosPont(state, 'ember')} secured
          </span>
        </div>
      </header>

      <div className="sor sor--gep" aria-label="Computer's hand">
        <h2 className="sor__cim">Computer ({lapok(gepKez.length)})</h2>
        <div className="lapsor lapsor--atlapolt">
          {gepKez.map((lap) => (
            <Kartya key={lap.id} lap={lap} hatlap={!state.kezekFelfedve} meret="kicsi" />
          ))}
        </div>
        <p className="talon">Stock: {lapok(state.talon.length)}</p>
      </div>

      <div className="sor sor--asztal">
        <h2 className="sor__cim">Table ({lapok(state.asztal.length)})</h2>
        <div
          className="lapsor lapsor--racs"
          role="group"
          aria-label="Table cards"
          style={{ '--oszlop': asztalOszlop, '--sor': asztalSor } as CSSProperties}
        >
          {state.asztal.map((lap) => (
            <Kartya
              key={lap.id}
              lap={lap}
              allapot={kartyaAllapot(lap.id, kivalasztottAsztal, ajanlottAsztaliLapok.has(lap.id))}
              onValaszt={valtAsztal}
              letiltva={!emberKovetkezik}
            />
          ))}
          {state.asztal.length === 0 && <p className="ures">The table is empty.</p>}
        </div>
      </div>

      <div className="hirek">
        <p className="allapotsor" role="status" aria-live="polite">
          {botGondolkodik
            ? 'The computer is thinking…'
            : state.fazis === 'jatszma-vege'
              ? `The game is over. Winner: ${state.gyoztes === 'ember' ? 'You' : 'the computer'}.`
              : state.fazis === 'pontozva'
                ? 'The round has been scored.'
                : emberKovetkezik
                  ? 'Your turn.'
                  : "Computer's turn."}
          {kivalasztottKez.length > 0 && ` Selected hand cards: ${kivalasztottKezOsszeg}.`}
          {kivalasztottAsztal.length > 0 && ` Selected table cards: ${kivalasztottAsztalOsszeg}.`}
        </p>

        {uzenet && (
          <p className="uzenet uzenet--hiba" role="alert">
            {uzenet}
          </p>
        )}

        {segitseg && bemondhato(state, 'ember') && state.fazis !== 'jatszma-vege' && (
          <p className="uzenet uzenet--info" data-teszt="bemondas-jelzes">
            You have 11 secured points: you can call out and win.
          </p>
        )}

        {korlatozas && <p className="uzenet uzenet--info">{korlatozas}</p>}

        {botMagyarazat && (
          <p className="uzenet uzenet--oktato" data-teszt="bot-magyarazat">
            {botMagyarazat.fajta === 'utes'
              ? `The computer played the ${botMagyarazat.kezlapok.join(' and ')} and captured: ${botMagyarazat.asztaliLapok.join(', ')} — both sides add up to ${botMagyarazat.osszeg}.${botMagyarazat.tabla ? ' That cleared the table: a sweep!' : ''}${botMagyarazat.pontlapok.length ? ` Scoring card: ${botMagyarazat.pontlapok.join(', ')}.` : ''}`
              : `The computer had no legal capture, so it laid down: ${botMagyarazat.kezlapok.join(', ')}.`}
          </p>
        )}

        {segitsegNyitva && segitsegAdat.aktiv && (
          <div className="segitseg" data-teszt="segitseg-panel">
            <p>{segitsegAdat.szabalySzoveg}</p>
            {segitsegAdat.szabalyosKezlapok.length > 0 && (
              <p>
                Hand cards that can capture:{' '}
                {segitsegAdat.szabalyosKezlapok
                  .map((id) => cardName(kezLapok.find((l) => l.id === id)!))
                  .join(', ')}
                .
              </p>
            )}
            {segitsegAdat.osszegMagyarazat && (
              <p>Your selection: {segitsegAdat.osszegMagyarazat}</p>
            )}
            <ul>
              {segitsegAdat.ajanlatok.map((a) => (
                <li key={a.asztaliLapok.join('-')}>{a.magyarazat}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="sor sor--kez">
        <h2 className="sor__cim rejtett">Your hand ({lapok(kezLapok.length)})</h2>
        <div
          className="lapsor lapsor--kez"
          role="group"
          aria-label="Your hand cards"
          style={{ '--oszlop': kezOszlop } as CSSProperties}
        >
          {kezLapok.map((lap) => (
            <Kartya
              key={lap.id}
              lap={lap}
              allapot={kartyaAllapot(
                lap.id,
                kivalasztottKez,
                segitsegAdat.szabalyosKezlapok.includes(lap.id),
              )}
              onValaszt={valtKez}
              letiltva={!emberKovetkezik}
            />
          ))}
        </div>
      </div>

      <div className="muveletsav" role="group" aria-label="Actions">
        <button
          type="button"
          className="muveletsav__fo"
          onClick={() =>
            kuld({ type: 'utes', kezlapok: kivalasztottKez, asztaliLapok: kivalasztottAsztal })
          }
          disabled={!emberKovetkezik || kivalasztottKez.length === 0}
        >
          Capture
        </button>
        <button
          type="button"
          className="muveletsav__fo"
          onClick={() => {
            const elso = kivalasztottKez[0];
            if (elso) kuld({ type: 'lerakas', kezlap: elso });
          }}
          disabled={!emberKovetkezik || kivalasztottKez.length !== 1}
        >
          Lay down
        </button>
        <button
          type="button"
          onClick={tisztit}
          disabled={kivalasztottKez.length + kivalasztottAsztal.length === 0}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            setSegitsegNyitva((x) => !x);
            if (!segitsegNyitva) onSegitsegKeres?.();
          }}
          disabled={!segitseg}
          aria-pressed={segitsegNyitva}
        >
          Help
        </button>
        <button
          type="button"
          className={bemondhato(state, 'ember') ? 'kiemelt' : ''}
          onClick={() => kuld({ type: 'bemondas' })}
          disabled={state.fazis === 'jatszma-vege'}
        >
          I'm out
        </button>
      </div>
    </section>
  );
}
