import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
const GYOKER = join(process.cwd(), 'src');
const RETEGEK = ['domain', 'application', 'content', 'persistence', 'ui'];
function fajlok(konyvtar) {
    const out = [];
    for (const nev of readdirSync(konyvtar)) {
        const teljes = join(konyvtar, nev);
        if (statSync(teljes).isDirectory())
            out.push(...fajlok(teljes));
        else if (/\.tsx?$/.test(nev))
            out.push(teljes);
    }
    return out;
}
function importok(forras) {
    const talalatok = [...forras.matchAll(/from\s+'([^']+)'/g)];
    return talalatok.map((m) => m[1]);
}
describe('Modulhatárok (tasks 1.4)', () => {
    it('mind az öt réteg létezik', () => {
        for (const reteg of RETEGEK) {
            expect(statSync(join(GYOKER, reteg)).isDirectory()).toBe(true);
        }
    });
    it('a domain réteg nem importál React-et, útválasztót vagy felső réteget', () => {
        const tiltott = /^(react|react-dom|react-router|@testing-library)/;
        for (const fajl of fajlok(join(GYOKER, 'domain'))) {
            for (const imp of importok(readFileSync(fajl, 'utf8'))) {
                expect(tiltott.test(imp), `${relative(GYOKER, fajl)} tiltott importja: ${imp}`).toBe(false);
                expect(/\.\.\/(ui|persistence|application|content)/.test(imp), `${relative(GYOKER, fajl)} felső rétegre hivatkozik: ${imp}`).toBe(false);
            }
        }
    });
    it('a domain réteg nem használ böngésző-API-t', () => {
        const tiltottMinta = /\b(window|document|localStorage|sessionStorage|navigator|indexedDB)\b|\bfetch\s*\(|globalThis\.crypto/;
        for (const fajl of fajlok(join(GYOKER, 'domain'))) {
            if (fajl.endsWith('.test.ts'))
                continue;
            const forras = readFileSync(fajl, 'utf8');
            expect(tiltottMinta.test(forras), `${relative(GYOKER, fajl)} böngésző-API-t használ`).toBe(false);
        }
    });
    it('az application és a content réteg sem importál React-et', () => {
        for (const reteg of ['application', 'content']) {
            for (const fajl of fajlok(join(GYOKER, reteg))) {
                for (const imp of importok(readFileSync(fajl, 'utf8'))) {
                    expect(/^react(-dom|-router.*)?$/.test(imp), `${fajl}: ${imp}`).toBe(false);
                }
            }
        }
    });
});
