/**
 * Injektálható véletlenforrás. A tartományi mag csak ezt az interfészt ismeri;
 * a böngészős kriptográfiai forrás az alkalmazásrétegben él.
 *
 * Fedett specifikáció: QA "A játékmag determinisztikus tesztelhetősége".
 */
export interface RandomSource {
  /** Egyenletes érték a [0, 1) intervallumból. */
  next(): number;
}

/** Determinisztikus, seedelt forrás (mulberry32). */
export function seededRandom(seed: number): RandomSource {
  // A seed keverése és a bemelegítés nélkül a kis, egymást követő seedek első értékei
  // erősen korrelálnának.
  let state = (Math.imul(seed >>> 0, 2654435761) ^ 0x9e3779b9) >>> 0;
  const forras: RandomSource = {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
  for (let i = 0; i < 4; i++) forras.next();
  return forras;
}

/** Fisher–Yates keverés; a bemenetet nem módosítja, a pakli megmarad. */
export function shuffle<T>(items: readonly T[], random: RandomSource): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random.next() * (i + 1));
    const a = out[i] as T;
    const b = out[j] as T;
    out[i] = b;
    out[j] = a;
  }
  return out;
}

export function pick<T>(items: readonly T[], random: RandomSource): T {
  if (items.length === 0) throw new Error('Üres halmazból nem lehet választani.');
  return items[Math.floor(random.next() * items.length)] as T;
}
