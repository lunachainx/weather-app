import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 개발 중에 /api 로 시작하는 요청은 Node 서버(5000번 포트)로 넘긴다
    // → 화면과 API가 같은 주소(localhost:5173)를 쓰게 되어 CORS 문제가 없고,
    //   배포 후 Vercel 구조(같은 도메인의 /api)와도 똑같아진다
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
