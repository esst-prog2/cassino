import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: 1,
    reporter: [['list']],
    use: {
        baseURL: 'http://localhost:4173',
        testIdAttribute: 'data-teszt',
        trace: 'on-first-retry',
    },
    projects: [
        { name: 'mobil', use: { ...devices['Pixel 5'] } },
        { name: 'keskeny', use: { ...devices['Pixel 5'], viewport: { width: 320, height: 640 } } },
    ],
    webServer: {
        command: 'npm run build && npm run preview -- --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: !process.env.CI,
        timeout: 240_000,
    },
});
