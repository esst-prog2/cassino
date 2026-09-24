import { expect, test } from '@playwright/test';
test.describe('Alkalmazáshéj és mobilos elrendezés (tasks 6.1, 6.3, 8.1)', () => {
    test('a kezdőoldal betölt, és a navigáció oda-vissza működik', async ({ page }) => {
        await page.goto('/');
        await expect(page.getByRole('heading', { level: 1, name: 'Magyar Kaszinó' })).toBeVisible();
        await page.getByRole('link', { name: 'Szabályok' }).click();
        await expect(page.getByRole('heading', { name: 'Szabályváltozatok' })).toBeVisible();
        await page.goBack();
        await expect(page.getByRole('heading', { level: 1, name: 'Magyar Kaszinó' })).toBeVisible();
        await page.goForward();
        await expect(page.getByRole('heading', { name: 'Szabályváltozatok' })).toBeVisible();
    });
    test('közvetlen útvonalbetöltés is működik', async ({ page }) => {
        await page.goto('/#/szabalyok/royal');
        await expect(page.getByRole('heading', { level: 1, name: 'Royal Casino' })).toBeVisible();
        await expect(page.getByTestId('jatszhatosag')).toHaveText('Csak ismertető');
    });
    test('nincs vízszintes oldalmozgatás 320, 375 és 768 pixel szélességen', async ({ page }) => {
        for (const width of [320, 375, 768]) {
            await page.setViewportSize({ width, height: 700 });
            await page.goto('/#/uj-jatek');
            await page.getByRole('button', { name: 'Indítás' }).click();
            await expect(page.getByLabel('Játéktér')).toBeVisible();
            const tullog = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
            expect(tullog, `vízszintes görgetés ${width}px szélességen`).toBe(false);
            await expect(page.getByRole('group', { name: 'Saját kézlapok' })).toBeVisible();
            await expect(page.getByRole('group', { name: 'Műveletek' })).toBeVisible();
        }
    });
    test('a játék billentyűzettel is használható, és a fókusz látható', async ({ page }) => {
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByLabel('Játéktér')).toBeVisible();
        await page.keyboard.press('Tab');
        const fokuszalt = await page.evaluate(() => document.activeElement?.tagName);
        expect(['A', 'BUTTON', 'INPUT']).toContain(fokuszalt);
    });
    test('a dokumentum nyelve magyar, és van élő státuszüzenet', async ({ page }) => {
        await page.goto('/#/uj-jatek');
        await expect(page.locator('html')).toHaveAttribute('lang', 'hu');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByRole('status').first()).toBeVisible();
    });
    test('csökkentett mozgásnál nincs átmenet a kártyákon', async ({ browser }) => {
        const context = await browser.newContext({ reducedMotion: 'reduce' });
        const page = await context.newPage();
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        const kartya = page.getByRole('group', { name: 'Saját kézlapok' }).getByRole('button').first();
        const atmenet = await kartya.evaluate((el) => getComputedStyle(el).transitionDuration);
        expect(['0s', '0.000001s', '1e-06s']).toContain(atmenet);
        await context.close();
    });
});
