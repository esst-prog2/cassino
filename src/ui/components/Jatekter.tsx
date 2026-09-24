/**
 * Reszponzív játéktér: gépi kéz, talon, asztal, emberi kéz, pontállás és műveletsáv.
 *
 * Fedett specifikáció:
 * - `offline-mobile-pwa` · "Mobilos játéktér" (320 CSS-pixeltől, vízszintes görgetés nélkül).
 * - `guided-learning` · "Szabályos lépések felfedezése", "Hibák tanító visszajelzése".
 * - BR "A bekapcsolt és a kikapcsolt segítség különbsége".
 */

import { useMemo, useState } from 'react';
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

function pontSzoveg(state: GameState, jatekos: PlayerId): string {
  return `${state.jatszmaPontok[jatekos]} játszmapont, ${halmozottBiztosPont(state, jatekos)} biztos`;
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

  return (
    <section className="jatekter" aria-label="Játéktér">
      <header className="pontsav">
        <div className="pontsav__oldal">
          <span className="pontsav__nev">Gép</span>
          <span className="pontsav__pont">{pontSzoveg(state, 'gep')}</span>
        </div>
        <div className="pontsav__kozep">
          <span className="cimke">Profil: {state.profil}</span>
          <span className="cimke">{state.leosztasSorszam}. leosztás</span>
          <span className="cimke">{SZAKASZ_SZOVEG[szakasz] ?? szakasz}</span>
        </div>
        <div className="pontsav__oldal">
          <span className="pontsav__nev">Te</span>
          <span className="pontsav__pont">{pontSzoveg(state, 'ember')}</span>
        </div>
      </header>

      <div className="sor sor--gep" aria-label="A gép keze">
        <h2 className="sor__cim">Gép keze ({gepKez.length} lap)</h2>
        <div className="lapsor lapsor--atlapolt">
          {gepKez.map((lap) => (
            <Kartya key={lap.id} lap={lap} hatlap={!state.kezekFelfedve} meret="kicsi" />
          ))}
        </div>
        <p className="talon">Talon: {state.talon.length} lap</p>
      </div>

      <div className="sor sor--asztal">
        <h2 className="sor__cim">Asztal ({state.asztal.length} lap)</h2>
        <div className="lapsor lapsor--racs" role="group" aria-label="Asztali lapok">
          {state.asztal.map((lap) => (
            <Kartya
              key={lap.id}
              lap={lap}
              allapot={kartyaAllapot(lap.id, kivalasztottAsztal, ajanlottAsztaliLapok.has(lap.id))}
              onValaszt={valtAsztal}
              letiltva={!emberKovetkezik}
            />
          ))}
          {state.asztal.length === 0 && <p className="ures">Az asztal üres.</p>}
        </div>
      </div>

      <div className="sor sor--kez">
        <h2 className="sor__cim">A te kezed ({kezLapok.length} lap)</h2>
        <div className="lapsor" role="group" aria-label="Saját kézlapok">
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

      <p className="allapotsor" role="status" aria-live="polite">
        {botGondolkodik
          ? 'A gép gondolkodik…'
          : state.fazis === 'jatszma-vege'
            ? `A játszma véget ért. Győztes: ${state.gyoztes === 'ember' ? 'Te' : 'a gép'}.`
            : state.fazis === 'pontozva'
              ? 'A leosztás pontozva.'
              : emberKovetkezik
                ? 'Te következel.'
                : 'A gép következik.'}
        {kivalasztottKez.length > 0 && ` Kijelölt kézlapok összege: ${kivalasztottKezOsszeg}.`}
        {kivalasztottAsztal.length > 0 &&
          ` Kijelölt asztali lapok összege: ${kivalasztottAsztalOsszeg}.`}
      </p>

      {korlatozas && <p className="uzenet uzenet--info">{korlatozas}</p>}

      {uzenet && (
        <p className="uzenet uzenet--hiba" role="alert">
          {uzenet}
        </p>
      )}

      {botMagyarazat && (
        <p className="uzenet uzenet--oktato" data-teszt="bot-magyarazat">
          {botMagyarazat.fajta === 'utes'
            ? `A gép a(z) ${botMagyarazat.kezlapok.join(' és ')} lappal elvitte: ${botMagyarazat.asztaliLapok.join(', ')} — mindkét oldal összege ${botMagyarazat.osszeg}.${botMagyarazat.tabla ? ' Ezzel kiürült az asztal: tábla!' : ''}${botMagyarazat.pontlapok.length ? ` Pontszerző lap: ${botMagyarazat.pontlapok.join(', ')}.` : ''}`
            : `A gépnek nem volt szabályos ütése, ezért lerakta: ${botMagyarazat.kezlapok.join(', ')}.`}
        </p>
      )}

      {segitsegNyitva && segitsegAdat.aktiv && (
        <div className="segitseg" data-teszt="segitseg-panel">
          <p>{segitsegAdat.szabalySzoveg}</p>
          {segitsegAdat.szabalyosKezlapok.length > 0 && (
            <p>
              Szabályos ütést adó kézlapok:{' '}
              {segitsegAdat.szabalyosKezlapok
                .map((id) => cardName(kezLapok.find((l) => l.id === id)!))
                .join(', ')}
              .
            </p>
          )}
          {segitsegAdat.osszegMagyarazat && <p>Kijelölésed: {segitsegAdat.osszegMagyarazat}</p>}
          <ul>
            {segitsegAdat.ajanlatok.map((a) => (
              <li key={a.asztaliLapok.join('-')}>{a.magyarazat}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="muveletsav" role="group" aria-label="Műveletek">
        <button
          type="button"
          onClick={() =>
            kuld({ type: 'utes', kezlapok: kivalasztottKez, asztaliLapok: kivalasztottAsztal })
          }
          disabled={!emberKovetkezik || kivalasztottKez.length === 0}
        >
          Ütés
        </button>
        <button
          type="button"
          onClick={() => {
            const elso = kivalasztottKez[0];
            if (elso) kuld({ type: 'lerakas', kezlap: elso });
          }}
          disabled={!emberKovetkezik || kivalasztottKez.length !== 1}
        >
          Lerakás
        </button>
        <button
          type="button"
          onClick={tisztit}
          disabled={kivalasztottKez.length + kivalasztottAsztal.length === 0}
        >
          Mégse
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
          Segítség
        </button>
        <button
          type="button"
          className={bemondhato(state, 'ember') ? 'kiemelt' : ''}
          onClick={() => kuld({ type: 'bemondas' })}
          disabled={state.fazis === 'jatszma-vege'}
        >
          Kint vagyok
        </button>
      </div>

      {segitseg && bemondhato(state, 'ember') && state.fazis !== 'jatszma-vege' && (
        <p className="uzenet uzenet--info" data-teszt="bemondas-jelzes">
          Megvan a 11 biztos pontod: bemondhatod a győzelmet.
        </p>
      )}

      <details className="pontbontas">
        <summary>Pontbontás (folyó leosztás)</summary>
        {(['ember', 'gep'] as PlayerId[]).map((jatekos) => (
          <div key={jatekos}>
            <h3>{jatekos === 'ember' ? 'Te' : 'Gép'}</h3>
            <ul>
              {bontas[jatekos].tetelek.map((t) => (
                <li key={t.kategoria}>
                  {t.cimke}: {t.pont} pont {t.biztos ? '(biztos)' : '(még nem dőlt el)'} —{' '}
                  {t.reszletek}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </details>
    </section>
  );
}
