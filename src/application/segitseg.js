/**
 * A kapcsolható segítség logikája — BR "A bekapcsolt és a kikapcsolt segítség különbsége",
 * `guided-learning` · "Szabályos lépések felfedezése".
 *
 * Bekapcsolt segítségnél a rendszer a szabálymotor `legalMoves` kimenetéből fokozatosan
 * fed fel: előbb a szabályos kézlapokat, majd a kijelöléshez tartozó asztali kombinációkat.
 * Kikapcsolt segítségnél semmit nem fed fel. A rendszer soha nem lép a játékos helyett.
 */
import { cardById, cardName, sumValues, szabalyosLepesek } from '../domain';
const URES = {
    aktiv: false,
    szabalyosKezlapok: [],
    ajanlatok: [],
    csakLerakas: false,
    osszegMagyarazat: null,
    szabalySzoveg: null,
};
function osszegSzoveg(ids) {
    const lapok = ids.map(cardById);
    const tagok = lapok.map((l) => `${cardName(l)} (${l.value})`).join(' + ');
    return `${tagok} = ${sumValues(lapok)}`;
}
function azonosHalmaz(a, b) {
    if (a.length !== b.length)
        return false;
    const halmaz = new Set(a);
    return b.every((id) => halmaz.has(id));
}
/**
 * @param segitseg a segítség kapcsolójának állása; kikapcsolva üres nézetet ad
 */
export function segitsegNezet(state, jatekos, kivalasztottKezlapok, segitseg) {
    if (!segitseg)
        return URES;
    const lepesek = szabalyosLepesek(state, jatekos);
    if (lepesek.length === 0)
        return { ...URES, aktiv: true };
    const utesek = lepesek.filter((m) => m.kind === 'utes');
    const csakLerakas = utesek.length === 0;
    const szabalyosKezlapok = new Set();
    for (const m of utesek)
        m.kezlapok.forEach((id) => szabalyosKezlapok.add(id));
    const ajanlatok = kivalasztottKezlapok.length === 0
        ? []
        : utesek
            .filter((m) => azonosHalmaz(m.kezlapok, kivalasztottKezlapok))
            .map((m) => ({
            asztaliLapok: m.asztaliLapok,
            osszeg: sumValues(m.asztaliLapok.map(cardById)),
            magyarazat: `${osszegSzoveg(m.asztaliLapok)} — pontosan annyi, mint a kézlapjaid összege.`,
        }));
    return {
        aktiv: true,
        szabalyosKezlapok: [...szabalyosKezlapok],
        ajanlatok,
        csakLerakas,
        osszegMagyarazat: kivalasztottKezlapok.length > 0 ? osszegSzoveg(kivalasztottKezlapok) : null,
        szabalySzoveg: csakLerakas
            ? 'Nincs szabályos ütésed, ezért pontosan egy lapot kell leraknod az asztalra.'
            : 'Van szabályos ütésed, ezért ütnöd kell: a lerakás most nem megengedett.',
    };
}
