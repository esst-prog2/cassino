import { expect, test } from '@playwright/test';
import { mentes, ultessMentest } from './segitok';
test.describe('Teljes játékfolyam (tasks 8.2)', () => {
    test('ütés, segítség ki- és visszakapcsolása, majd „Kint vagyok” lezárás', async ({ page }) => {
        await ultessMentest(page, mentes({
            emberKez: ['K9', 'P3', 'T7'],
            gepKez: ['R13', 'K4', 'T3'],
            asztal: ['R9', 'T5'],
            emberGyujtott: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'],
            tablakEmber: 4,
        }));
        await page.goto('/#/jatek');
        // Bekapcsolt segítség: a szabályos kézlap meg van jelölve.
        await expect(page.getByRole('button', { name: /kőr kilences, szabályos lépés/ })).toBeVisible();
        // Kikapcsolás játék közben: a jelölés eltűnik, a játszma folytatódik.
        await page.getByRole('checkbox', { name: /Segítség/ }).click();
        await expect(page.getByRole('button', { name: /szabályos lépés/ })).toHaveCount(0);
        await expect(page.getByText('Te következel.')).toBeVisible();
        // Visszakapcsolás.
        await page.getByRole('checkbox', { name: /Segítség/ }).click();
        await expect(page.getByRole('button', { name: /kőr kilences, szabályos lépés/ })).toBeVisible();
        // Ütés végrehajtása.
        await page.getByRole('button', { name: /^kőr kilences/ }).click();
        await page.getByRole('button', { name: /^káró kilences/ }).click();
        await page.getByRole('button', { name: 'Ütés' }).click();
        await expect(page.getByRole('button', { name: /^kőr kilences/ })).toHaveCount(0);
        // A gép lép, majd újra mi következünk.
        await expect(page.getByText('Te következel.')).toBeVisible({ timeout: 5000 });
        // „Kint vagyok”: 4 ász (4) + káró 10 (2) + pikk 2 (1) + 4 tábla (4) = 11 biztos pont.
        await expect(page.getByTestId('bemondas-jelzes')).toBeVisible();
        await page.getByRole('button', { name: 'Kint vagyok' }).click();
        await expect(page.getByTestId('jatszma-osszegzo')).toContainText('Győztes: Te');
    });
    test('a kötelező ütés szabályát elmagyarázza', async ({ page }) => {
        await ultessMentest(page, mentes({ emberKez: ['K9', 'P2'], gepKez: ['R13'], asztal: ['R9', 'T7'] }));
        await page.goto('/#/jatek');
        await page.getByRole('button', { name: /^pikk kettes/ }).click();
        await page.getByRole('button', { name: 'Lerakás' }).click();
        await expect(page.getByRole('alert')).toContainText('Ütés kötelező');
    });
});
test.describe('Tutorial első leckéje (tasks 8.2)', () => {
    test('a lecke teljesíthető, és feloldja a következőt', async ({ page }) => {
        await page.goto('/#/tanulas');
        await page.getByRole('link', { name: /A lapok értéke/ }).click();
        await page.getByRole('button', { name: /^kőr bubi/ }).click();
        await page.getByRole('button', { name: /^pikk ötös/ }).click();
        await page.getByRole('button', { name: /^treff hatos/ }).click();
        await page.getByRole('button', { name: 'Ütés' }).click();
        await expect(page.getByTestId('lecke-magyarazat')).toContainText('5 + 6 = 11');
        await page.getByRole('button', { name: 'Következő helyzet' }).click();
        await page.getByRole('button', { name: /^treff király/ }).click();
        await page.getByRole('button', { name: /^káró nyolcas/ }).click();
        await page.getByRole('button', { name: /^kőr ötös/ }).click();
        await page.getByRole('button', { name: 'Ütés' }).click();
        await page.getByRole('button', { name: 'Lecke befejezése' }).click();
        await expect(page.getByTestId('lecke-teljesitve')).toBeVisible();
        await page.getByRole('link', { name: 'Vissza a tanuláshoz' }).click();
        await expect(page.getByRole('link', { name: /Egylapos ütés — elérhető/ })).toBeVisible();
        // A haladás újratöltés után is megmarad.
        await page.reload();
        await expect(page.getByRole('link', { name: /A lapok értéke — teljesítve/ })).toBeVisible();
    });
});
