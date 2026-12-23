import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const wordpressProxy = {
  '/api/wordpress/posts': {
    target: 'https://wordpress.hccf.onmy.cloud',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/api\/wordpress\/posts/, '/wp-json/wp/v2/posts'),
  },
};

export default defineConfig({
  plugins: [react()],
  server: { proxy: wordpressProxy },
  preview: { proxy: wordpressProxy },
  build: { outDir: 'dist' },
});
