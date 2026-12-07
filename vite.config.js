import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run server` runs the game server on 3001; the dev client talks to it through this proxy.
    proxy: { '/socket.io': { target: 'http://localhost:3001', ws: true } },
  },
})
