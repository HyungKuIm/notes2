import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // dev 서버에서만 백엔드로 전달. 배포 시에는 Spring이 같은 출처에서 /notes를 직접 처리한다.
      '/notes': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
