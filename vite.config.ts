import react from '@vitejs/plugin-react-swc';
import { defineConfig, ServerOptions } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

const serverOptions: ServerOptions = {
  watch: {
    usePolling: true,
  },
  host: true,
  strictPort: true,
  port: 8080,
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  // base: '/',
  esbuild: {
    // drop: ['console', 'debugger'],
  },
  base: '/v1/',
  preview: {
    port: 6006,
    strictPort: true,
  },
  server: serverOptions,
});
