import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  build: {
    sourcemap: false
  },
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx']
  },
    server: {
      proxy: {
        '/api': {
          target: 'https://localhost:7018',
          changeOrigin: true,
          secure: false,
        },
      },
    },
});


