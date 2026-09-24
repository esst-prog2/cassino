import { expect, test } from '@playwright/test';
test.describe('PWA, offline működés és hálózati adatminimalizálás (tasks 7.4, 7.5, 8.3)', () => {
    test('érvényes manifeszt és ikonok érhetők el', async ({ page, request }) => {
        await page.goto('/');
        const link = page.locator('link[rel="manifest"]');
        await expect(link).toHaveCount(1);
        const href = await link.getAttribute('href');
        const valasz = await request.get(new URL(href, 'http://localhost:4173/').toString());
        expect(valasz.ok()).toBe(true);
        const manifeszt = await valasz.json();
        expect(manifeszt.display).toBe('standalone');
        expect(manifeszt.lang).toBe('hu');
        const meretek = manifeszt.icons.map((i) => i.sizes);
        expect(meretek).toContain('192x192');
        expect(meretek).toContain('512x512');
        expect(manifeszt.icons.some((i) => i.purpose === 'maskable')).toBe(true);
    });
    test('játék közben nincs külső vagy backend-kérés', async ({ page }) => {
        const idegen = [];
        page.on('request', (keres) => {
            const url = keres.url();
            if (!url.startsWith('http://localhost:4173') && !url.startsWith('data:'))
                idegen.push(url);
        });
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByLabel('Játéktér')).toBeVisible();
        await page.waitForTimeout(1500);
        await page.goto('/#/tanulas');
        await expect(page.getByRole('heading', { name: 'Tanulás' })).toBeVisible();
        expect(idegen, `külső kérések: ${idegen.join(', ')}`).toEqual([]);
    });
    test('az első betöltés után offline is megnyílik és játszható', async ({ page, context }) => {
        await page.goto('/');
        await page.waitForFunction(() => navigator.serviceWorker?.controller !== null || navigator.serviceWorker?.ready !== null);
        await page.evaluate(() => navigator.serviceWorker.ready);
        // Adjunk időt az előzetes gyorsítótárazásnak.
        await page.waitForTimeout(3000);
        await context.setOffline(true);
        await page.reload();
        await expect(page.getByRole('heading', { level: 1, name: 'Magyar Kaszinó' })).toBeVisible();
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByLabel('Játéktér')).toBeVisible();
        await page.goto('/#/szabalyok');
        await expect(page.getByRole('heading', { name: 'Szabályváltozatok' })).toBeVisible();
        await context.setOffline(false);
    });
});
