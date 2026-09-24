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
      <h1>Magyar Kaszinó</h1>
      <p>
        Kétjátékos magyar Kaszinó gépi ellenféllel: tanulj játék közben, offline is, fiók és szerver
        nélkül.
      </p>

      {mentesFigyelmeztetes && (
        <div className="uzenet uzenet--hiba" role="alert">
          <p>{mentesFigyelmeztetes}</p>
          <button type="button" onClick={zardLeAFigyelmeztetest}>
            Rendben
          </button>
        </div>
      )}
      {!taroloElerheto && (
        <p className="uzenet uzenet--info">
          A böngésző helyi tára nem érhető el, ezért a haladás csak eddig a munkamenetig őrződik
          meg.
        </p>
      )}

      <nav className="menu">
        <Link className="gomb kiemelt" to="/tanulas">
          Tanulás
        </Link>
        <Link className="gomb" to="/uj-jatek">
          Új játék
        </Link>
        {jatszma && (
          <Link className="gomb" to="/jatek" data-teszt="folytatas">
            Játszma folytatása
          </Link>
        )}
        <Link className="gomb" to="/szabalyok">
          Szabályok
        </Link>
        <Link className="gomb" to="/beallitasok">
          Beállítások
        </Link>
      </nav>

      <dl className="statisztika">
        <dt>Teljesített leckék</dt>
        <dd>
          {elorehaladas.teljesitettLeckek.length} / {LECKEK.length}
        </dd>
        <dt>Lejátszott játszmák</dt>
        <dd>{statisztika.jatszottJatszmak}</dd>
        <dt>Megnyert játszmák</dt>
        <dd>{statisztika.nyertJatszmak}</dd>
        <dt>Segítség nélkül befejezett játszmák</dt>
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
      <h1>Új játszma</h1>

      <fieldset>
        <legend>Pontozási profil</legend>
        {(Object.keys(PROFILOK) as ProfileId[]).map((id) => (
          <label key={id}>
            <input
              type="radio"
              name="profil"
              value={id}
              checked={beallitasok.profil === id}
              onChange={() => allitsdProfilt(id)}
            />
            {PROFILOK[id].nev} — kártyatöbbség {PROFILOK[id].kartyatobbseg}, pikktöbbség{' '}
            {PROFILOK[id].pikktobbseg}
          </label>
        ))}
        {jatszma && jatszma.fazis !== 'jatszma-vege' && (
          <p className="uzenet uzenet--info" data-teszt="profil-figyelmeztetes">
            Fut egy játszma a(z) {jatszma.profil} profillal. A profilváltás csak az új játszmára
            érvényes; a futó játszma szabályai változatlanok.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend>Gépi ellenfél szintje</legend>
        {(['oktato', 'normal'] as BotSzint[]).map((szint) => (
          <label key={szint}>
            <input
              type="radio"
              name="szint"
              value={szint}
              checked={beallitasok.botSzint === szint}
              onChange={() => allitsdBotSzintet(szint)}
            />
            {szint === 'oktato' ? 'Oktató' : 'Normál'}
          </label>
        ))}
        <p className="sugo">
          A szint független a segítség kapcsolójától: bármelyik szint bármelyik állással játszható.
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
        Indítás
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
      <h1>Tanulás</h1>
      <p>A leckék egymásra épülnek: a teljesített lecke oldja fel a következő tanulási lépést.</p>
      <ol className="leckelista">
        {[...LECKEK]
          .sort((a, b) => a.sorrend - b.sorrend)
          .map((lecke) => {
            const allapot = leckeAllapota(elorehaladas, lecke);
            return (
              <li key={lecke.id} data-allapot={allapot}>
                {allapot === 'zarolt' ? (
                  <span>{lecke.cim} — zárolt (előbb teljesítsd az előzőt)</span>
                ) : (
                  <Link to={`/tanulas/${lecke.id}`}>
                    {lecke.cim} — {allapot === 'teljesitve' ? 'teljesítve' : 'elérhető'}
                  </Link>
                )}
              </li>
            );
          })}
      </ol>

      <h2>Előrehaladás törlése</h2>
      <p>Ez csak a tanulási előrehaladást törli; a beállítások és a mentett játszma megmaradnak.</p>
      {megerosites ? (
        <>
          <p role="alert">Biztosan törlöd a tanulási előrehaladást?</p>
          <button
            type="button"
            onClick={() => {
              torolATanulast();
              setMegerosites(false);
            }}
          >
            Igen, törlöm
          </button>
          <button type="button" onClick={() => setMegerosites(false)}>
            Mégse
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setMegerosites(true)}>
          Tanulási előrehaladás törlése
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
        <h1>Nincs ilyen lecke</h1>
        <Link className="gomb" to="/tanulas">
          Vissza a tanuláshoz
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
        korlatozas={kesz ? null : `Tipp: ${helyzet.tipp}`}
      />

      {kesz && (
        <div className="osszegzo" data-teszt="lecke-magyarazat">
          <p>{helyzet.magyarazat}</p>
          {teljesitve ? (
            <>
              <p data-teszt="lecke-teljesitve">Teljesítetted a leckét.</p>
              <Link className="gomb kiemelt" to="/tanulas">
                Vissza a tanuláshoz
              </Link>
            </>
          ) : (
            <button type="button" className="kiemelt" onClick={tovabb}>
              {index + 1 < lecke.helyzetek.length ? 'Következő helyzet' : 'Lecke befejezése'}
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
      <h1>Szabályváltozatok</h1>
      <p>A magyar Kaszinó játszható; a nemzetközi változatok ebben a kiadásban csak ismertetők.</p>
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
      <h2>Összehasonlítás</h2>
      <div
        className="tablazatdoboz"
        tabIndex={0}
        role="region"
        aria-label="Összehasonlító táblázat"
      >
        <table>
          <caption>A változatok legfontosabb eltérései</caption>
          <thead>
            <tr>
              <th scope="col">Változat</th>
              <th scope="col">Kézméret</th>
              <th scope="col">Lapértékek</th>
              <th scope="col">Ütés</th>
              <th scope="col">Építés</th>
              <th scope="col">Célpontszám</th>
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
        <h1>Nincs ilyen ismertető</h1>
        <Link className="gomb" to="/szabalyok">
          Vissza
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
        <dt>Játékosszám</dt>
        <dd>{valtozat.mezok.jatekosszam}</dd>
        <dt>Osztás</dt>
        <dd>{valtozat.mezok.osztas}</dd>
        <dt>Lapértékek</dt>
        <dd>{valtozat.mezok.lapertekek}</dd>
        <dt>Ütés</dt>
        <dd>{valtozat.mezok.utes}</dd>
        <dt>Építés</dt>
        <dd>{valtozat.mezok.epites}</dd>
        <dt>Tábla</dt>
        <dd>{valtozat.mezok.tabla}</dd>
        <dt>Pontozás</dt>
        <dd>{valtozat.mezok.pontozas}</dd>
        <dt>Győzelmi feltétel</dt>
        <dd>{valtozat.mezok.gyozelmiFeltetel}</dd>
      </dl>
      <h2>Források</h2>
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
          Új magyar játszma
        </Link>
      ) : (
        <p data-teszt="nem-jatszhato">
          Ez a változat ebben a kiadásban nem játszható, csak ismertető.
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
      <h1>Beállítások</h1>

      <fieldset>
        <legend>Segítség</legend>
        <label className="kapcsolo">
          <input
            type="checkbox"
            checked={beallitasok.segitseg}
            onChange={(e) => allitsdSegitseget(e.target.checked)}
          />
          Segítség bekapcsolva
        </label>
        <p className="sugo">
          Alapértelmezésben bekapcsolva; játék közben bármikor átállítható, és nem függ a gépi
          nehézségi szinttől.
        </p>
      </fieldset>

      <fieldset>
        <legend>Pontozási profil</legend>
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
            A futó játszma profilja ({jatszma.profil}) nem módosul; a választás az új játszmára
            érvényes.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend>Gépi ellenfél szintje</legend>
        {(['oktato', 'normal'] as BotSzint[]).map((szint) => (
          <label key={szint}>
            <input
              type="radio"
              name="szint-beallitas"
              value={szint}
              checked={beallitasok.botSzint === szint}
              onChange={() => allitsdBotSzintet(szint)}
            />
            {szint === 'oktato' ? 'Oktató' : 'Normál'}
          </label>
        ))}
      </fieldset>

      <h2>Helyi adatok</h2>
      <p>
        Minden adat a készülékeden marad: nincs fiók, szerver és analitika. Itt minden helyi adat
        törölhető.
      </p>
      {megerosites ? (
        <>
          <p role="alert">
            Biztosan törölsz minden helyi adatot: az aktív mentést, a beállításokat, a tanulási
            előrehaladást és a helyi eredményeket?
          </p>
          <button
            type="button"
            onClick={() => {
              torolMindenHelyiAdatot();
              setMegerosites(false);
            }}
          >
            Igen, törlöm
          </button>
          <button type="button" onClick={() => setMegerosites(false)}>
            Mégse
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setMegerosites(true)}>
          Minden helyi adat törlése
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
