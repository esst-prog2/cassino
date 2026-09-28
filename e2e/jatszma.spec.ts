import { expect, test } from '@playwright/test';
import { mentes, ultessMentest } from './segitok';

test.describe('Teljes játékfolyam (tasks 8.2)', () => {
  test('ütés, segítség ki- és visszakapcsolása, majd „Kint vagyok” lezárás', async ({ page }) => {
    await ultessMentest(
      page,
      mentes({
        emberKez: ['K9', 'P3', 'T7'],
        gepKez: ['R13', 'K4', 'T3'],
        asztal: ['R9', 'T5'],
        emberGyujtott: ['P1', 'K1', 'R1', 'T1', 'R10', 'P2'],
        tablakEmber: 4,
      }),
    );
    await page.goto('/#/jatek');

    // Bekapcsolt segítség: a szabályos kézlap meg van jelölve.
    await expect(page.getByRole('button', { name: /nine of hearts, legal move/ })).toBeVisible();

    // Kikapcsolás játék közben: a jelölés eltűnik, a játszma folytatódik.
    await page.getByRole('checkbox', { name: /Help/ }).click();
    await expect(page.getByRole('button', { name: /legal move/ })).toHaveCount(0);
    await expect(page.getByText('Your turn.')).toBeVisible();

    // Visszakapcsolás.
    await page.getByRole('checkbox', { name: /Help/ }).click();
    await expect(page.getByRole('button', { name: /nine of hearts, legal move/ })).toBeVisible();

    // Ütés végrehajtása.
    await page.getByRole('button', { name: /^nine of hearts/ }).click();
    await page.getByRole('button', { name: /^nine of diamonds/ }).click();
    await page.getByRole('button', { name: 'Capture' }).click();
    await expect(page.getByRole('button', { name: /^nine of hearts/ })).toHaveCount(0);

    // A gép lép, majd újra mi következünk.
    await expect(page.getByText('Your turn.')).toBeVisible({ timeout: 5000 });

    // „Kint vagyok”: 4 ász (4) + káró 10 (2) + pikk 2 (1) + 4 tábla (4) = 11 biztos pont.
    await expect(page.getByTestId('bemondas-jelzes')).toBeVisible();
    await page.getByRole('button', { name: "I'm out" }).click();
    await expect(page.getByTestId('jatszma-osszegzo')).toContainText('Winner: You');
  });

  test('a kötelező ütés szabályát elmagyarázza', async ({ page }) => {
    await ultessMentest(
      page,
      mentes({ emberKez: ['K9', 'P2'], gepKez: ['R13'], asztal: ['R9', 'T7'] }),
    );
    await page.goto('/#/jatek');
    await page.getByRole('button', { name: /^two of spades/ }).click();
    await page.getByRole('button', { name: 'Lay down' }).click();
    await expect(page.getByRole('alert')).toContainText('You must capture');
  });
});

test.describe('Tutorial első leckéje (tasks 8.2)', () => {
  test('a lecke teljesíthető, és feloldja a következőt', async ({ page }) => {
    await page.goto('/#/tanulas');
    await page.getByRole('link', { name: /Card values/ }).click();

    await page.getByRole('button', { name: /^jack of hearts/ }).click();
    await page.getByRole('button', { name: /^five of spades/ }).click();
    await page.getByRole('button', { name: /^six of clubs/ }).click();
    await page.getByRole('button', { name: 'Capture' }).click();
    await expect(page.getByTestId('lecke-magyarazat')).toContainText('5 + 6 = 11');

    await page.getByRole('button', { name: 'Next situation' }).click();
    await page.getByRole('button', { name: /^king of clubs/ }).click();
    await page.getByRole('button', { name: /^eight of diamonds/ }).click();
    await page.getByRole('button', { name: /^five of hearts/ }).click();
    await page.getByRole('button', { name: 'Capture' }).click();
    await page.getByRole('button', { name: 'Finish lesson' }).click();

    await expect(page.getByTestId('lecke-teljesitve')).toBeVisible();
    await page.getByRole('link', { name: 'Back to lessons' }).click();
    await expect(
      page.getByRole('link', { name: /Capturing with one card — available/ }),
    ).toBeVisible();

    // A haladás újratöltés után is megmarad.
    await page.reload();
    await expect(page.getByRole('link', { name: /Card values — completed/ })).toBeVisible();
  });
});
