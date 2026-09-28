/**
 * Kezdőoldal, új játék, tanulás, lecke, szabályismertetők és beállítások képernyők.
 */

import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { BotSzint } from '../../application';
import { botLepes, keszitsNezetet, leckeAllapota } from '../../application';
import { LECKEK, leckeById } from '../../content/leckek';
import type { LeckeAkcio, LeckeHelyzet } from '../../content/leckek';
import { JATSZHATOSAG_CIMKE, VALTOZATOK, valtozatById } from '../../content/valtozatok';
import type { Command, GameState, ProfileId } from '../../domain';
import { PROFILOK, epitsAllapotot, moveKey, seededRandom, vegrehajt } from '../../domain';
import { useAlkalmazas } from '../allapot';
import { Jatekter } from '../components/Jatekter';

// ---------------------------------------------------------------------------

export function Kezdolap() {
  const {
    jatszma,
    elorehaladas,
    statisztika,
    mentesFigyelmeztetes,
    zardLeAFigyelmeztetest,
    taroloElerheto,
  } = useAlkalmazas();
  return (
    <section className="lap">
      <h1>Hungarian Casino</h1>
      <p>
        Two-player Hungarian Casino against the computer. Learn as you play, even offline, with no
        account and no server.
      </p>

      {mentesFigyelmeztetes && (
        <div className="uzenet uzenet--hiba" role="alert">
          <p>{mentesFigyelmeztetes}</p>
          <button type="button" onClick={zardLeAFigyelmeztetest}>
            OK
          </button>
        </div>
      )}
      {!taroloElerheto && (
        <p className="uzenet uzenet--info">
          Your browser's local storage is unavailable, so progress is kept only for this session.
        </p>
      )}

      <nav className="menu">
        <Link className="gomb kiemelt" to="/tanulas">
          Learn
        </Link>
        <Link className="gomb" to="/uj-jatek">
          New game
        </Link>
        {jatszma && (
          <Link className="gomb" to="/jatek" data-teszt="folytatas">
            Continue game
          </Link>
        )}
        <Link className="gomb" to="/szabalyok">
          Rules
        </Link>
        <Link className="gomb" to="/beallitasok">
          Settings
        </Link>
      </nav>

      <dl className="statisztika">
        <dt>Lessons completed</dt>
        <dd>
          {elorehaladas.teljesitettLeckek.length} / {LECKEK.length}
        </dd>
        <dt>Games played</dt>
        <dd>{statisztika.jatszottJatszmak}</dd>
        <dt>Games won</dt>
        <dd>{statisztika.nyertJatszmak}</dd>
        <dt>Games finished without help</dt>
        <dd>{elorehaladas.segitsegNelkulBefejezettJatszmak}</dd>
      </dl>
    </section>
  );
}

// ---------------------------------------------------------------------------

export function UjJatek() {
  const { beallitasok, allitsdProfilt, allitsdBotSzintet, inditsUjJatszmat, jatszma } =
    useAlkalmazas();
  const navigate = useNavigate();

  return (
    <section className="lap">
      <h1>New game</h1>

      <fieldset>
        <legend>Scoring profile</legend>
        {(Object.keys(PROFILOK) as ProfileId[]).map((id) => (
          <label key={id}>
            <input
              type="radio"
              name="profil"
              value={id}
              checked={beallitasok.profil === id}
              onChange={() => allitsdProfilt(id)}
            />
            {PROFILOK[id].nev} — most cards {PROFILOK[id].kartyatobbseg}, most spades{' '}
            {PROFILOK[id].pikktobbseg}
          </label>
        ))}
        {jatszma && jatszma.fazis !== 'jatszma-vege' && (
          <p className="uzenet uzenet--info" data-teszt="profil-figyelmeztetes">
            A game with the {jatszma.profil} profile is in progress. A new profile applies only to
            the next game; the current game keeps its rules.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend>Computer opponent level</legend>
        {(['oktato', 'normal'] as BotSzint[]).map((szint) => (
          <label key={szint}>
            <input
              type="radio"
              name="szint"
              value={szint}
              checked={beallitasok.botSzint === szint}
              onChange={() => allitsdBotSzintet(szint)}
            />
            {szint === 'oktato' ? 'Tutor' : 'Normal'}
          </label>
        ))}
        <p className="sugo">
          The level is independent of the help switch: any level works with help on or off.
        </p>
      </fieldset>

      <button
        type="button"
        className="kiemelt"
        onClick={() => {
          inditsUjJatszmat();
          navigate('/jatek');
        }}
      >
        Start
      </button>
    </section>
  );
}

// ---------------------------------------------------------------------------

export function Tanulas() {
  const { elorehaladas, torolATanulast } = useAlkalmazas();
  const [megerosites, setMegerosites] = useState(false);

  return (
    <section className="lap">
      <h1>Learn</h1>
      <p>Lessons build on each other: finishing a lesson unlocks the next one.</p>
      <ol className="leckelista">
        {[...LECKEK]
          .sort((a, b) => a.sorrend - b.sorrend)
          .map((lecke) => {
            const allapot = leckeAllapota(elorehaladas, lecke);
            return (
              <li key={lecke.id} data-allapot={allapot}>
                {allapot === 'zarolt' ? (
                  <span>{lecke.cim} — locked (finish the previous lesson first)</span>
                ) : (
                  <Link to={`/tanulas/${lecke.id}`}>
                    {lecke.cim} — {allapot === 'teljesitve' ? 'completed' : 'available'}
                  </Link>
                )}
              </li>
            );
          })}
      </ol>

      <h2>Reset progress</h2>
      <p>This clears only your lesson progress; your settings and saved game are kept.</p>
      {megerosites ? (
        <>
          <p role="alert">Are you sure you want to clear your lesson progress?</p>
          <button
            type="button"
            onClick={() => {
              torolATanulast();
              setMegerosites(false);
            }}
          >
            Yes, clear it
          </button>
          <button type="button" onClick={() => setMegerosites(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setMegerosites(true)}>
          Clear lesson progress
        </button>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------

function akcioKulcsa(akcio: LeckeAkcio): string {
  if (akcio.kind === 'bemondas') return 'bemondas';
  return akcio.kind === 'utes'
    ? moveKey({ kind: 'utes', kezlapok: akcio.kezlapok, asztaliLapok: akcio.asztaliLapok })
    : moveKey({ kind: 'lerakas', kezlap: akcio.kezlap });
}

function parancsKulcsa(parancs: Command): string {
  if (parancs.type === 'bemondas') return 'bemondas';
  return parancs.type === 'utes'
    ? moveKey({ kind: 'utes', kezlapok: parancs.kezlapok, asztaliLapok: parancs.asztaliLapok })
    : moveKey({ kind: 'lerakas', kezlap: parancs.kezlap });
}

export function LeckeKepernyo() {
  const { leckeId } = useParams();
  const { beallitasok, jelodLeckeTeljesitve, elorehaladas } = useAlkalmazas();
  const lecke = leckeId ? leckeById(leckeId) : undefined;
  const [index, setIndex] = useState(0);
  const [allapot, setAllapot] = useState<GameState | null>(null);
  const [kesz, setKesz] = useState(false);

  const helyzet: LeckeHelyzet | undefined = lecke?.helyzetek[index];
  const kezdo = useMemo(() => (helyzet ? epitsAllapotot(helyzet.allapot) : null), [helyzet]);

  if (!lecke || !helyzet || !kezdo) {
    return (
      <section className="lap">
        <h1>Lesson not found</h1>
        <Link className="gomb" to="/tanulas">
          Back to lessons
        </Link>
      </section>
    );
  }

  const aktualis = allapot ?? kezdo;
  const elfogadottKulcsok = helyzet.elfogadottLepesek.map(akcioKulcsa);

  const onParancs = (parancs: Command) => {
    const kulcs = parancsKulcsa(parancs);
    if (!elfogadottKulcsok.includes(kulcs)) {
      // A leckében csak a tanított lépés fogadható el; a motor validációja is lefut.
      const motor = vegrehajt(aktualis, 'ember', parancs);
      if (!motor.ok) return motor;
      return { ok: false as const, reason: 'A_LECKE_MAS_LEPEST_KER' as const, state: aktualis };
    }
    const eredmeny = vegrehajt(aktualis, 'ember', parancs);
    if (eredmeny.ok) {
      setAllapot(eredmeny.state);
      setKesz(true);
    }
    return eredmeny;
  };

  const tovabb = () => {
    if (index + 1 < lecke.helyzetek.length) {
      setIndex(index + 1);
      setAllapot(null);
      setKesz(false);
      return;
    }
    jelodLeckeTeljesitve(lecke.id);
  };

  const teljesitve = elorehaladas.teljesitettLeckek.includes(lecke.id);

  return (
    <section className="lap">
      <h1>{lecke.cim}</h1>
      <p>{lecke.bevezeto}</p>
      <p className="uzenet uzenet--info" data-teszt="lecke-utasitas">
        {helyzet.utasitas}
      </p>

      <Jatekter
        state={aktualis}
        segitseg={beallitasok.segitseg}
        botGondolkodik={false}
        botMagyarazat={null}
        onParancs={onParancs}
        korlatozas={kesz ? null : `Tip: ${helyzet.tipp}`}
      />

      {kesz && (
        <div className="osszegzo" data-teszt="lecke-magyarazat">
          <p>{helyzet.magyarazat}</p>
          {teljesitve ? (
            <>
              <p data-teszt="lecke-teljesitve">You completed the lesson.</p>
              <Link className="gomb kiemelt" to="/tanulas">
                Back to lessons
              </Link>
            </>
          ) : (
            <button type="button" className="kiemelt" onClick={tovabb}>
              {index + 1 < lecke.helyzetek.length ? 'Next situation' : 'Finish lesson'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------

export function Szabalyok() {
  return (
    <section className="lap">
      <h1>Rule variants</h1>
      <p>
        Hungarian Casino is playable; the international variants are reference only in this version.
      </p>
      <ul className="valtozatlista">
        {VALTOZATOK.map((v) => (
          <li key={v.id}>
            <Link to={`/szabalyok/${v.id}`}>{v.nev}</Link>{' '}
            <span className={`cimke cimke--${v.jatszhatosag}`}>
              {JATSZHATOSAG_CIMKE[v.jatszhatosag]}
            </span>
          </li>
        ))}
      </ul>
      <h2>Comparison</h2>
      <div className="tablazatdoboz" tabIndex={0} role="region" aria-label="Comparison table">
        <table>
          <caption>Key differences between the variants</caption>
          <thead>
            <tr>
              <th scope="col">Variant</th>
              <th scope="col">Hand size</th>
              <th scope="col">Card values</th>
              <th scope="col">Capturing</th>
              <th scope="col">Building</th>
              <th scope="col">Target score</th>
            </tr>
          </thead>
          <tbody>
            {VALTOZATOK.map((v) => (
              <tr key={v.id}>
                <th scope="row">{v.nev}</th>
                <td>{v.mezok.osztas}</td>
                <td>{v.mezok.lapertekek}</td>
                <td>{v.mezok.utes}</td>
                <td>{v.mezok.epites}</td>
                <td>{v.mezok.gyozelmiFeltetel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ValtozatReszletek() {
  const { valtozatId } = useParams();
  const valtozat = valtozatId ? valtozatById(valtozatId) : undefined;
  if (!valtozat) {
    return (
      <section className="lap">
        <h1>Variant not found</h1>
        <Link className="gomb" to="/szabalyok">
          Back
        </Link>
      </section>
    );
  }
  return (
    <section className="lap">
      <h1>{valtozat.nev}</h1>
      <p className={`cimke cimke--${valtozat.jatszhatosag}`} data-teszt="jatszhatosag">
        {JATSZHATOSAG_CIMKE[valtozat.jatszhatosag]}
      </p>
      <p>{valtozat.osszefoglalo}</p>
      {valtozat.megjegyzes && <p className="uzenet uzenet--info">{valtozat.megjegyzes}</p>}
      <dl>
        <dt>Players</dt>
        <dd>{valtozat.mezok.jatekosszam}</dd>
        <dt>Deal</dt>
        <dd>{valtozat.mezok.osztas}</dd>
        <dt>Card values</dt>
        <dd>{valtozat.mezok.lapertekek}</dd>
        <dt>Capturing</dt>
        <dd>{valtozat.mezok.utes}</dd>
        <dt>Building</dt>
        <dd>{valtozat.mezok.epites}</dd>
        <dt>Sweep</dt>
        <dd>{valtozat.mezok.tabla}</dd>
        <dt>Scoring</dt>
        <dd>{valtozat.mezok.pontozas}</dd>
        <dt>Winning condition</dt>
        <dd>{valtozat.mezok.gyozelmiFeltetel}</dd>
      </dl>
      <h2>Sources</h2>
      <ul>
        {valtozat.forrasok.map((f) => (
          <li key={f.hely}>
            <a href={f.hely} rel="noreferrer noopener" target="_blank">
              {f.cim}
            </a>
          </li>
        ))}
      </ul>
      {valtozat.jatszhatosag === 'jatszhato' ? (
        <Link className="gomb kiemelt" to="/uj-jatek">
          New Hungarian game
        </Link>
      ) : (
        <p data-teszt="nem-jatszhato">
          This variant is not playable in this version; it is reference only.
        </p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------

export function BeallitasokKepernyo() {
  const {
    beallitasok,
    allitsdProfilt,
    allitsdBotSzintet,
    allitsdSegitseget,
    torolMindenHelyiAdatot,
    jatszma,
  } = useAlkalmazas();
  const [megerosites, setMegerosites] = useState(false);

  return (
    <section className="lap">
      <h1>Settings</h1>

      <fieldset>
        <legend>Help</legend>
        <label className="kapcsolo">
          <input
            type="checkbox"
            checked={beallitasok.segitseg}
            onChange={(e) => allitsdSegitseget(e.target.checked)}
          />
          Help on
        </label>
        <p className="sugo">
          On by default. You can switch it any time during a game, and it does not depend on the
          computer's level.
        </p>
      </fieldset>

      <fieldset>
        <legend>Scoring profile</legend>
        {(Object.keys(PROFILOK) as ProfileId[]).map((id) => (
          <label key={id}>
            <input
              type="radio"
              name="profil-beallitas"
              value={id}
              checked={beallitasok.profil === id}
              onChange={() => allitsdProfilt(id)}
            />
            {PROFILOK[id].nev}
          </label>
        ))}
        {jatszma && jatszma.fazis !== 'jatszma-vege' && (
          <p className="sugo">
            The current game's profile ({jatszma.profil}) does not change; your choice applies to
            the next game.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend>Computer opponent level</legend>
        {(['oktato', 'normal'] as BotSzint[]).map((szint) => (
          <label key={szint}>
            <input
              type="radio"
              name="szint-beallitas"
              value={szint}
              checked={beallitasok.botSzint === szint}
              onChange={() => allitsdBotSzintet(szint)}
            />
            {szint === 'oktato' ? 'Tutor' : 'Normal'}
          </label>
        ))}
      </fieldset>

      <h2>Local data</h2>
      <p>
        All data stays on your device: no account, no server, no analytics. You can delete all local
        data here.
      </p>
      {megerosites ? (
        <>
          <p role="alert">
            Delete all local data: the saved game, settings, lesson progress and local results. Are
            you sure?
          </p>
          <button
            type="button"
            onClick={() => {
              torolMindenHelyiAdatot();
              setMegerosites(false);
            }}
          >
            Yes, clear it
          </button>
          <button type="button" onClick={() => setMegerosites(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setMegerosites(true)}>
          Delete all local data
        </button>
      )}
    </section>
  );
}

/** Tesztekhez és fejlesztéshez: determinisztikus botdöntés előnézete. */
export function botElonezet(state: GameState, szint: BotSzint) {
  return botLepes(keszitsNezetet(state, 'gep'), {
    szint,
    random: seededRandom(1),
    segitseg: false,
  });
}
