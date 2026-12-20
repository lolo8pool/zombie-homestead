import { defineConfig } from 'vite';

export default defineConfig({
  base: '/zombie-homestead/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
});
