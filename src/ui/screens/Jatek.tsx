/**
 * Játék képernyő: a gépi kör ütemezve fut, a felület nem blokkol, és a játékos
 * nem léphet a bot körében — QA "A gépi lépés válaszideje".
 */

import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { BotMagyarazat } from '../../application';
import { botLepes, keszitsNezetet } from '../../application';
import {
  bemondhato,
  lepesParancsa,
  masikJatekos,
  pontbontasAllapotbol,
  GYOZELMI_KUSZOB,
} from '../../domain';
import type { PlayerId } from '../../domain';
import { useAlkalmazas } from '../allapot';
import { Jatekter } from '../components/Jatekter';

/** A gép gondolkodási ideje: látható visszajelzés, de bőven az 1 másodperces kereten belül. */
export const GEP_GONDOLKODASI_IDO_MS = 450;

export function Jatek() {
  const alkalmazas = useAlkalmazas();
  const { jatszma, beallitasok, hajtsVegre, inditsKovetkezoLeosztast, random } = alkalmazas;
  const [gondolkodik, setGondolkodik] = useState(false);
  const [botMagyarazat, setBotMagyarazat] = useState<BotMagyarazat | null>(null);

  const gepKovetkezik =
    jatszma !== null &&
    jatszma.soronLevo === 'gep' &&
    jatszma.fazis !== 'pontozva' &&
    jatszma.fazis !== 'jatszma-vege';

  useEffect(() => {
    if (!jatszma || !gepKovetkezik) {
      setGondolkodik(false);
      return;
    }
    setGondolkodik(true);
    const idozito = setTimeout(() => {
      // A gépi ellenfél automatikusan bemond, amikor eléri a feltételt.
      if (bemondhato(jatszma, 'gep')) {
        hajtsVegre({ type: 'bemondas' }, 'gep');
        setGondolkodik(false);
        return;
      }
      const dontes = botLepes(keszitsNezetet(jatszma, 'gep'), {
        szint: beallitasok.botSzint,
        random,
        segitseg: beallitasok.segitseg,
      });
      setBotMagyarazat(dontes.magyarazat);
      hajtsVegre(lepesParancsa(dontes.move));
      setGondolkodik(false);
    }, GEP_GONDOLKODASI_IDO_MS);
    return () => clearTimeout(idozito);
  }, [jatszma, gepKovetkezik, beallitasok.botSzint, beallitasok.segitseg, hajtsVegre, random]);

  // A leosztás végén a küszöböt elérő gép magától bemond; enélkül a játszma megakadna.
  useEffect(() => {
    if (
      !jatszma ||
      jatszma.fazis !== 'pontozva' ||
      !bemondhato(jatszma, 'gep') ||
      bemondhato(jatszma, 'ember')
    ) {
      return;
    }
    const idozito = setTimeout(
      () => hajtsVegre({ type: 'bemondas' }, 'gep'),
      GEP_GONDOLKODASI_IDO_MS,
    );
    return () => clearTimeout(idozito);
  }, [jatszma, hajtsVegre]);

  // Kikapcsolt segítségnél nem marad a képernyőn korábbi magyarázat.
  useEffect(() => {
    if (!beallitasok.segitseg) setBotMagyarazat(null);
  }, [beallitasok.segitseg]);

  const onParancs = useCallback(
    (parancs: Parameters<typeof hajtsVegre>[0]) => {
      if (gondolkodik) return null;
      setBotMagyarazat(null);
      return hajtsVegre(parancs);
    },
    [hajtsVegre, gondolkodik],
  );

  if (!jatszma) {
    return (
      <section className="lap">
        <h1>No game in progress</h1>
        <p>Start a new one, or go back to the home page.</p>
        <Link className="gomb" to="/uj-jatek">
          New game
        </Link>
      </section>
    );
  }

  const bontas = pontbontasAllapotbol(jatszma, true);

  return (
    <section className="lap lap--jatek">
      <h1 className="rejtett">Hungarian Casino game</h1>
      <Jatekter
        state={jatszma}
        segitseg={beallitasok.segitseg}
        botGondolkodik={gondolkodik}
        botMagyarazat={beallitasok.segitseg ? botMagyarazat : null}
        onParancs={onParancs}
        onSegitsegKeres={alkalmazas.jegyezdASegitsegkerest}
      />

      {jatszma.fazis === 'pontozva' && (
        <div className="osszegzo" data-teszt="leosztas-osszegzo">
          <h2>End of round {jatszma.leosztasSorszam}</h2>
          {(['ember', 'gep'] as PlayerId[]).map((jatekos) => (
            <div key={jatekos}>
              <h3>{jatekos === 'ember' ? 'You' : 'Computer'}</h3>
              <ul>
                {bontas[jatekos].tetelek.map((t) => (
                  <li key={t.kategoria}>
                    {t.cimke}: {t.pont} pt — {t.reszletek}
                  </li>
                ))}
              </ul>
              <p>
                Round total: {bontas[jatekos].osszesen} · Game score:{' '}
                {jatszma.jatszmaPontok[jatekos]} / {GYOZELMI_KUSZOB}
              </p>
            </div>
          ))}
          {bemondhato(jatszma, 'ember') ? (
            <>
              <p>You reached the target: call out to win the game.</p>
              <button
                type="button"
                className="kiemelt"
                onClick={() => onParancs({ type: 'bemondas' })}
              >
                I'm out — win the game
              </button>
            </>
          ) : bemondhato(jatszma, masikJatekos('ember')) ? (
            <p>The computer reached the target and calls out…</p>
          ) : (
            <button type="button" className="kiemelt" onClick={inditsKovetkezoLeosztast}>
              Next round
            </button>
          )}
        </div>
      )}

      {jatszma.fazis === 'jatszma-vege' && (
        <div className="osszegzo" data-teszt="jatszma-osszegzo">
          <h2>Game over</h2>
          <p>
            Winner: {jatszma.gyoztes === 'ember' ? 'You' : 'the computer'} — final score:{' '}
            {jatszma.jatszmaPontok.ember} : {jatszma.jatszmaPontok.gep}
          </p>
          <button type="button" className="kiemelt" onClick={alkalmazas.inditsUjJatszmat}>
            New game
          </button>
          <Link className="gomb" to="/">
            Home
          </Link>
        </div>
      )}
    </section>
  );
}
