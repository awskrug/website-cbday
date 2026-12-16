import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 빌드 결과는 저장소 최상위(GitHub Pages가 배포하는 위치)로 나간다.
// 이전 빌드 결과는 scripts/clean.mjs가 지운다. CNAME, favicon.png 등은 건드리지 않는다.
export default defineConfig({
  plugins: [react()],
  base: '/',
  publicDir: false,
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.js'],
  },
});
