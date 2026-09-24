import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            'virtual:pwa-register/react': new URL('./src/test/pwaStub.ts', import.meta.url).pathname,
        },
    },
    test: {
        globals: true,
        projects: [
            {
                extends: true,
                test: {
                    name: 'mag',
                    // A tartományi mag böngésző nélkül fut — QA "A játékmag determinisztikus tesztelhetősége".
                    environment: 'node',
                    globals: true,
                    include: ['src/{domain,content,application}/**/*.test.ts', 'src/architektura.test.ts'],
                },
            },
            {
                extends: true,
                test: {
                    name: 'felulet',
                    environment: 'jsdom',
                    globals: true,
                    setupFiles: ['src/test/setup.ts'],
                    include: ['src/{ui,persistence}/**/*.test.{ts,tsx}'],
                },
            },
        ],
    },
});
