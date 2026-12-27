import { defineConfig } from 'vite';

// Trang chủ HPVN đặt game ở /game/trang-trai-hang-soc/, nên chạy thử cũng dùng đúng đường dẫn đó.
export default defineConfig({
  base: '/game/trang-trai-hang-soc/',
  optimizeDeps: { entries: ['index.html'] },
  server: { port: 5173, headers: { 'Cache-Control': 'no-cache, max-age=0, must-revalidate' } },
});
