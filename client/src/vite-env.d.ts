/// <reference types="vite/client" />

// .env의 VITE_ 변수 타입 (import.meta.env.VITE_API_URL 자동완성/검사용)
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
