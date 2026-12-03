import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    // GitHub Pages serves the app from /<repository-name>/
    base: env.VITE_BASE_PATH || '/health-care-dashboard/',
    plugins: [
      react(),
      svgr({
        svgrOptions: {
          plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
          svgoConfig: {
            plugins: [
              {
                name: 'preset-default',
                params: { overrides: { removeViewBox: false } },
              },
              // Several icons share ids such as "clip-path"; prefix them so
              // inlined SVGs never reference each other's definitions.
              'prefixIds',
            ],
          },
        },
      }),
    ],
  }
})
