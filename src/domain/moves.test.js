import { describe, expect, it } from 'vitest';
import { cardById } from './cards';
import { asztaliKombinaciok, kezReszhalmazok, legalMoves, lehetsegesUtesek, moveKey, } from './moves';
const lapok = (ids) => ids.map(cardById);
function kulcsok(moves) {
    return moves.map(moveKey).sort();
}
describe('Kombinációk és szabályos lépések (tasks 3.1, 3.2)', () => {
    it('a kéz nem üres részhalmazai legfeljebb heten vannak', () => {
        expect(kezReszhalmazok(lapok(['P1', 'K2', 'R3']))).toHaveLength(7);
        expect(kezReszhalmazok(lapok(['P1']))).toHaveLength(1);
        expect(kezReszhalmazok([])).toHaveLength(0);
    });
    it('egylapos ütés: azonos értékű asztali lap', () => {
        const moves = legalMoves(lapok(['K9']), lapok(['P9', 'T4']));
        expect(kulcsok(moves)).toEqual(['utes:K9|P9']);
    });
    it('többlapos asztali kombináció: 11 = 5 + 6 figurás lappal', () => {
        // Példa "Figurás lap értékének használata"
        const moves = legalMoves(lapok(['K11']), lapok(['P5', 'T6']));
        expect(kulcsok(moves)).toEqual(['utes:K11|P5,T6']);
    });
    it('több kézlapos ütés: 3 + 5 elviszi a 8-ast, a 4-est nem', () => {
        // Példa "Több kézlapos ütés"
        const moves = lehetsegesUtesek(lapok(['P3', 'K5', 'T7']), lapok(['R8', 'K4']));
        const kulcs = kulcsok(moves);
        expect(kulcs).toContain('utes:K5,P3|R8');
        // Egy akció pontosan egy asztali készletet visz el: a 3+5 lépés csak a 8-ast viszi.
        const harom_ot = moves.find((m) => moveKey(m) === 'utes:K5,P3|R8');
        expect(harom_ot?.kind).toBe('utes');
        if (harom_ot?.kind === 'utes') {
            expect(harom_ot.asztaliLapok).toEqual(['R8']);
        }
        // Ugyanakkor a 8-as és a 4-es EGYÜTT is elvihető, de csak egyetlen készletként (5+7=12).
        expect(kulcs).toContain('utes:K5,T7|K4,R8');
    });
    it('ugyanaz az asztali készlet két kézlap-részhalmazzal külön lépés', () => {
        // Példa "Ugyanaz az asztali készlet két kézlap-részhalmazzal"
        const moves = lehetsegesUtesek(lapok(['K9', 'P4', 'T5']), lapok(['R9']));
        expect(kulcsok(moves)).toEqual(['utes:K9|R9', 'utes:P4,T5|R9']);
    });
    it('a 13-as korlát kivétel nélkül érvényes a kézlapok oldalán', () => {
        // Példa "Tizenháromnál nagyobb kombináció": 13 feletti kézösszeg akkor sem jó,
        // ha az asztali lapok összege ugyanannyi.
        const moves = lehetsegesUtesek(lapok(['K12', 'P3']), lapok(['R8', 'T7']));
        expect(kulcsok(moves)).not.toContain('utes:K12,P3|R8,T7');
        expect(moves.every((m) => m.kind === 'utes')).toBe(true);
    });
    it('a király egymagában 13 értékű, ezért elvihet egy 13 összegű készletet', () => {
        const moves = lehetsegesUtesek(lapok(['P13']), lapok(['R8', 'T5']));
        expect(kulcsok(moves)).toEqual(['utes:P13|R8,T5']);
    });
    it('nem egyező összegre nincs lépés', () => {
        expect(lehetsegesUtesek(lapok(['P3']), lapok(['R8', 'T5']))).toHaveLength(0);
    });
    it('ütés mellett nem ad vissza lerakást (kötelező ütés)', () => {
        const moves = legalMoves(lapok(['P9', 'K2']), lapok(['R9', 'T7']));
        expect(moves.every((m) => m.kind === 'utes')).toBe(true);
    });
    it('ütés hiányában minden kézlap lerakása szabályos', () => {
        const moves = legalMoves(lapok(['P3', 'K4']), lapok(['R13', 'T12']));
        expect(kulcsok(moves)).toEqual(['lerakas:K4', 'lerakas:P3']);
    });
    it('asztali kombinációk: minden részhalmaz pontosan a célösszeget adja', () => {
        const asztal = lapok(['P1', 'K2', 'R3', 'T4', 'P5']);
        for (const cel of [1, 3, 5, 7, 9, 13]) {
            for (const keszlet of asztaliKombinaciok(asztal, cel)) {
                expect(keszlet.reduce((a, c) => a + c.value, 0)).toBe(cel);
                expect(keszlet.length).toBeGreaterThan(0);
            }
        }
    });
    it('nagy asztalon is korlátos időben fut', () => {
        const asztal = lapok(['P1', 'K1', 'R1', 'T1', 'P2', 'K2', 'R2', 'T2', 'P3', 'K3', 'R3', 'T3']);
        const kezdes = Date.now();
        const moves = lehetsegesUtesek(lapok(['P13', 'K12', 'R11']), asztal);
        expect(Date.now() - kezdes).toBeLessThan(1000);
        expect(moves.length).toBeGreaterThan(0);
    });
});
