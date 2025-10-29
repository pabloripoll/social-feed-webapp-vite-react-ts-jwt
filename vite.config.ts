import { defineConfig, loadEnv } from 'vite';
import type { UserConfigExport, ConfigEnv } from 'vite';
import react from '@vitejs/plugin-react'

export default ({ mode }: ConfigEnv): UserConfigExport => {
  // Load env file based on `mode` in the current process cwd.
  // Set the third parameter to '' to load all env vars, not just VITE_*
  const env = loadEnv(mode, process.cwd(), '')

  return defineConfig({
    plugins: [react()],
    server: {
      host: true,
      port: parseInt(env.VITE_PORT ?? '') || 5173,
    },
  })
}
