import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The preview proxy forwards requests with a Host header of
// "<port>-<sandbox id>.<public host suffix>". Vite's dev-server host guard
// needs that suffix explicitly; it is only present inside the sandbox, so this
// is a no-op anywhere else.
const publicHostSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      ...(publicHostSuffix ? [`.${publicHostSuffix}`] : []),
    ],
    proxy: {
      '/api': {
        target: 'http://api:4000',
        changeOrigin: true,
      },
    },
  },
})
