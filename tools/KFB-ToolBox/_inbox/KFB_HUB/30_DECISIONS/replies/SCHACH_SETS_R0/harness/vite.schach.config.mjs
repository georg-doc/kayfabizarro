import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ root: process.cwd(), publicDir: 'site-extra', plugins: [react()], server: { port: 5199, strictPort: true, fs: { strict: false } }, optimizeDeps: { entries: ["schach_h/index.html"] } })
