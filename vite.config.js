import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/setlist': {
          target: 'https://api.setlist.fm',
          changeOrigin: true,
          secure: true,
          rewrite: (path) => {
            // Rewrite /api/setlist/... to /rest/1.0/...
            return path.replace(/^\/api\/setlist/, '/rest/1.0')
          },
          configure: (proxy, _options) => {
            proxy.on('proxyReq', (proxyReq, req, _res) => {
              // Add API key header from environment variable
              const apiKey = env.VITE_SETLIST_FM_API_KEY
              console.log('Proxy request - API Key present:', !!apiKey)
              if (apiKey) {
                proxyReq.setHeader('x-api-key', apiKey)
              }
              proxyReq.setHeader('Accept', 'application/json')
            })
            proxy.on('error', (err, req, res) => {
              console.error('Proxy error:', err)
            })
          },
        },
      },
    },
  }
})

