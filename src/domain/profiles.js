/**
 * Pontozási profilok.
 *
 * Fedett specifikáció:
 * - BR "Klasszikus magyar 3+1 pontozás", BR "Alternatív magyar 2+2 pontozás",
 *   BR "Az alapértelmezett profil a magyar 3+1", E "Pontozási profil".
 * - A profil KIZÁRÓLAG a kártya- és pikktöbbség súlyát cseréli; minden más fix.
 * - A győzelmi küszöb mindkét profilban 11 pont (7. döntés).
 */
export const PROFIL_3_1 = {
    id: '3+1',
    nev: 'Klasszikus magyar (3+1)',
    kartyatobbseg: 3,
    pikktobbseg: 1,
    karo10: 2,
    pikk2: 1,
    aszonkent: 1,
    tablankent: 1,
    jatszhato: true,
};
export const PROFIL_2_2 = {
    id: '2+2',
    nev: 'Alternatív magyar (2+2)',
    kartyatobbseg: 2,
    pikktobbseg: 2,
    karo10: 2,
    pikk2: 1,
    aszonkent: 1,
    tablankent: 1,
    jatszhato: true,
};
export const PROFILOK = {
    '3+1': PROFIL_3_1,
    '2+2': PROFIL_2_2,
};
export const ALAPERTELMEZETT_PROFIL = '3+1';
/** A győzelmi küszöb mindkét profilban azonos. */
export const GYOZELMI_KUSZOB = 11;
export function getProfile(id) {
    const p = PROFILOK[id];
    if (!p)
        throw new Error(`Ismeretlen pontozási profil: ${id}`);
    return p;
}
export function isProfileId(value) {
    return value === '3+1' || value === '2+2';
}
