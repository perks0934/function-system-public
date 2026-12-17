import { defineConfig } from 'vite';
import { resolve } from 'node:path';
// x-nihil, rebuilt from its compiled chunks (the readable sources were lost on 4 nov 2026): the pages are the entries,
// the chunks under assets/ are the code, prettified; vite re-hashes the names and rewrites the imports
export default defineConfig({
  base: '/x-nihil/',
  build: {
    outDir: 'dist', emptyOutDir: true, target: 'es2022', minify: 'esbuild', sourcemap: false, cssCodeSplit: true, modulePreload: { polyfill: false }, chunkSizeWarningLimit: 3000,
    rollupOptions: { input: { index: resolve(__dirname, 'index.html'), ggl: resolve(__dirname, 'ggl.html'), cormac: resolve(__dirname, 'cormac.html'), jlt: resolve(__dirname, 'jlt.html'), burroughs: resolve(__dirname, 'burroughs.html'), feed: resolve(__dirname, 'feed.html'), axbe: resolve(__dirname, 'axbe.html'), gnosys: resolve(__dirname, 'gnosys.html') } },
  },
});
