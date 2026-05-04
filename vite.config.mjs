import { defineConfig, loadEnv } from 'vite';

/** Same env injection Parcel provided via `.env` → `process.env.*` in app code. */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const keys = ['ALGOLIA_APP_ID', 'ALGOLIA_API_KEY', 'ALGOLIA_INDEX'];
  const define = {};

  for (const key of keys) {
    define[`process.env.${key}`] = JSON.stringify(env[key] ?? '');
  }

  return {
    define,
    server: {
      port: 3000,
      // Add the specific host from your error message here
      allowedHosts: ['9sp2yk-3000.csb.app'],
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
