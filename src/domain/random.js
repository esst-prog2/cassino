/** Determinisztikus, seedelt forrás (mulberry32). */
export function seededRandom(seed) {
    // A seed keverése és a bemelegítés nélkül a kis, egymást követő seedek első értékei
    // erősen korrelálnának.
    let state = (Math.imul(seed >>> 0, 2654435761) ^ 0x9e3779b9) >>> 0;
    const forras = {
        next() {
            state = (state + 0x6d2b79f5) >>> 0;
            let t = state;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        },
    };
    for (let i = 0; i < 4; i++)
        forras.next();
    return forras;
}
/** Fisher–Yates keverés; a bemenetet nem módosítja, a pakli megmarad. */
export function shuffle(items, random) {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(random.next() * (i + 1));
        const a = out[i];
        const b = out[j];
        out[i] = b;
        out[j] = a;
    }
    return out;
}
export function pick(items, random) {
    if (items.length === 0)
        throw new Error('Üres halmazból nem lehet választani.');
    return items[Math.floor(random.next() * items.length)];
}
