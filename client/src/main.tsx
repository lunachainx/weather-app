import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// index.html의 <div id="root">를 찾는다 (없으면 앱을 띄울 수 없으므로 바로 에러)
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('index.html에 id="root" 요소가 없습니다');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
