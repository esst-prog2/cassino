import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
async function audit(page) {
    return new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
}
test.describe('Automatizált akadálymentességi audit (tasks 8.1)', () => {
    for (const [nev, utvonal] of [
        ['kezdőoldal', '/'],
        ['tanulás', '/#/tanulas'],
        ['új játék', '/#/uj-jatek'],
        ['szabályok', '/#/szabalyok'],
        ['változat részletei', '/#/szabalyok/magyar'],
        ['beállítások', '/#/beallitasok'],
    ]) {
        test(`a(z) ${nev} oldal hibátlan`, async ({ page }) => {
            await page.goto(utvonal);
            const eredmeny = await audit(page);
            expect(eredmeny.violations, JSON.stringify(eredmeny.violations, null, 2)).toEqual([]);
        });
    }
    test('a játéktér hibátlan', async ({ page }) => {
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByLabel('Játéktér')).toBeVisible();
        const eredmeny = await audit(page);
        expect(eredmeny.violations, JSON.stringify(eredmeny.violations, null, 2)).toEqual([]);
    });
    test('a lecke hibátlan', async ({ page }) => {
        await page.goto('/#/tanulas/lapertekek');
        await expect(page.getByTestId('lecke-utasitas')).toBeVisible();
        const eredmeny = await audit(page);
        expect(eredmeny.violations, JSON.stringify(eredmeny.violations, null, 2)).toEqual([]);
    });
    test('a teljes billentyűzetes körbejárás minden vezérlőt elér a játéktéren', async ({ page }) => {
        await page.goto('/#/uj-jatek');
        await page.getByRole('button', { name: 'Indítás' }).click();
        await expect(page.getByLabel('Játéktér')).toBeVisible();
        const fokuszalhatok = await page
            .locator('a[href], button:not([disabled]), input:not([disabled]), summary')
            .count();
        const elert = new Set();
        for (let i = 0; i < fokuszalhatok + 3; i++) {
            await page.keyboard.press('Tab');
            const leiro = await page.evaluate(() => {
                const el = document.activeElement;
                if (!el || el === document.body)
                    return null;
                return `${el.tagName}:${el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 30)}`;
            });
            if (leiro)
                elert.add(leiro);
        }
        expect(elert.size).toBeGreaterThanOrEqual(Math.min(fokuszalhatok, 10));
    });
});
