// .env 파일을 가장 먼저 읽는다 (아래 라우트 파일들이 process.env 값을 쓰기 때문에 순서 중요)
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import weatherKmaRoutes from './routes/weatherKma';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// 기상청 인증키 누락 경고
if (!process.env.WEATHER_HUB_SERVICE_KEY) {
  console.warn('⚠️  WEATHER_HUB_SERVICE_KEY가 없습니다. server/.env를 확인하세요.');
}

app.use(cors());
app.use(express.json());

// 기상청 API 프록시 (/api/weather-kma/current, /api/weather-kma/forecast)
app.use('/api/weather-kma', weatherKmaRoutes);

// 서버 동작 확인용
app.get('/', (_req, res) => {
  res.json({ message: 'Weather API Server' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
