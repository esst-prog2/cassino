export function masikJatekos(p) {
    return p === 'ember' ? 'gep' : 'ember';
}
/** Elutasítási okkódok; a tartalmi réteg fordítja magyar magyarázattá. */
export const REASON_CODE_LISTA = [
    'NEM_A_JATEKOS_KOVETKEZIK',
    'A_JATSZMA_LEZARULT',
    'A_LEOSZTAS_LEZARULT',
    'URES_KIVALASZTAS',
    'TUL_SOK_KEZLAP',
    'ISMERETLEN_KEZLAP',
    'ISMERETLEN_ASZTALI_LAP',
    'ISMETELT_LAP_A_KIVALASZTASBAN',
    'KEZLAPOK_OSSZEGE_TOBB_MINT_13',
    'OSSZEGEK_NEM_EGYEZNEK',
    'UTES_KOTELEZO',
    'KORAI_BEMONDAS',
    'A_LECKE_MAS_LEPEST_KER',
];
