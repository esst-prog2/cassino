import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    base: './',
    plugins: [
        react(),
        VitePWA({
            registerType: 'prompt',
            includeAssets: ['kartyak/**/*.svg', 'ikonok/*.png', 'LICENC-kartyak.txt'],
            manifest: {
                name: 'Magyar Kaszinó',
                short_name: 'Kaszinó',
                description: 'A magyar, kétjátékos Kaszinó kártyajáték telefonra: tanulás, gépi ellenfél, offline játék.',
                lang: 'hu',
                dir: 'ltr',
                start_url: './',
                scope: './',
                display: 'standalone',
                orientation: 'any',
                background_color: '#0f2a1d',
                theme_color: '#0f2a1d',
                categories: ['games', 'education'],
                icons: [
                    { src: 'ikonok/ikon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
                    { src: 'ikonok/ikon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
                    {
                        src: 'ikonok/ikon-maszkolhato-512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable',
                    },
                ],
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,json}'],
                maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
                navigateFallback: 'index.html',
                cleanupOutdatedCaches: true,
                clientsClaim: false,
                skipWaiting: false,
            },
            devOptions: { enabled: false },
        }),
    ],
    build: { target: 'es2022', sourcemap: false },
});
