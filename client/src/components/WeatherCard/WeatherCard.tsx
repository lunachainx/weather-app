import './WeatherCard.css';
import type { CurrentWeather } from '../../types/weather';

// 강수형태 코드 → 화면에 보여줄 이모지
const PRECIPITATION_EMOJI: Record<number, string> = {
  0: '🌤️',
  1: '🌧️',
  2: '🌨️',
  3: '❄️',
  5: '🌦️',
  6: '🌨️',
  7: '🌨️',
};

// "20261121", "1500" → "11월 21일 15:00"
function formatBaseDateTime(baseDate: string, baseTime: string): string {
  const month = Number(baseDate.slice(4, 6));
  const day = Number(baseDate.slice(6, 8));
  const hour = baseTime.slice(0, 2);
  const minute = baseTime.slice(2, 4);
  return `${month}월 ${day}일 ${hour}:${minute}`;
}

// 이 컴포넌트가 받는 값 (Java로 치면 생성자 파라미터)
interface WeatherCardProps {
  weather: CurrentWeather | null;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  // 데이터가 없으면 아무것도 그리지 않는다
  if (!weather) {
    return null;
  }

  // 강수형태에 맞는 이모지 (모르는 코드면 기본 이모지)
  const emoji = PRECIPITATION_EMOJI[weather.precipitationTypeCode] || '🌡️';

  // 강수가 있을 때만 "비", "눈" 등을 설명으로 보여준다
  let description = '맑음 또는 흐림 (강수 없음)';
  if (weather.precipitationTypeCode !== 0) {
    description = weather.precipitationType;
  }

  return (
    <div className="weather-card">
      <p className="emoji">{emoji}</p>
      <p className="temperature">{Math.round(weather.temperature)}°C</p>
      <p className="description">{description}</p>
      <div className="details">
        <span>습도 {weather.humidity}%</span>
        <span>풍속 {weather.windSpeed}m/s</span>
        <span>1시간 강수 {weather.rainfall1h}mm</span>
      </div>
      <p className="base-time">
        {formatBaseDateTime(weather.baseDate, weather.baseTime)} 관측 · 격자 {weather.nx}, {weather.ny}
      </p>
    </div>
  );
}
