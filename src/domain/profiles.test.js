import { describe, expect, it } from 'vitest';
import { ALAPERTELMEZETT_PROFIL, GYOZELMI_KUSZOB, PROFILOK, PROFIL_2_2, PROFIL_3_1, getProfile, isProfileId, } from './profiles';
describe('Szabályprofilok (tasks 2.3)', () => {
    it('az alapértelmezett profil a magyar 3+1', () => {
        expect(ALAPERTELMEZETT_PROFIL).toBe('3+1');
        expect(getProfile('3+1')).toBe(PROFIL_3_1);
    });
    it('a két profil kizárólag a kártya- és pikktöbbség súlyában tér el', () => {
        const { kartyatobbseg: k1, pikktobbseg: p1, ...fix1 } = PROFIL_3_1;
        const { kartyatobbseg: k2, pikktobbseg: p2, ...fix2 } = PROFIL_2_2;
        expect(k1).toBe(3);
        expect(p1).toBe(1);
        expect(k2).toBe(2);
        expect(p2).toBe(2);
        expect({ ...fix1, id: null, nev: null }).toEqual({ ...fix2, id: null, nev: null });
    });
    it('a győzelmi küszöb mindkét profilban 11 pont', () => {
        expect(GYOZELMI_KUSZOB).toBe(11);
        expect(Object.keys(PROFILOK)).toEqual(['3+1', '2+2']);
    });
    it('ismeretlen profilt elutasít', () => {
        expect(isProfileId('3+2')).toBe(false);
        expect(isProfileId('2+2')).toBe(true);
        expect(() => getProfile('3+2')).toThrow();
    });
});
