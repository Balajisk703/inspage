import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/logo.png'],
      manifest: {
        name: 'InstaXbot - Social Media Automation',
        short_name: 'InstaXbot',
        description: 'Premium social media automation platform.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#FF5722',
        lang: 'en',
        icons: [
          {
            src: '/icons/logo.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/logo.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      devOptions: {
        enabled: true
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp,mp4}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024
      }
    })
  ]
});
