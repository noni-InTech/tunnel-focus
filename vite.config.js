import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Tunnel Focus',
        short_name: 'Focus',
        start_url: '/',
        description: 'Single-target focus & distraction parking lot',
        theme_color: '#0a0a0c',
        background_color: '#0a0a0c',
        display: 'standalone',
        icons: [
  {
    src: 'public/pwa-192x192.png',
    sizes: '192x192',
    type: 'image/png',
    purpose :'any'
  },
  {
    src: 'public/pwa-512x512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose :'any'
  }
]
      },
    }),
  ],
})