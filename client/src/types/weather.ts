// ─────────────────────────────────────────────
// 서버 API 응답 타입
// server/types/weather.ts 와 같은 모양이어야 한다 (서버가 이 모양으로 내려준다)
// Java로 치면 응답 DTO 클래스
// ─────────────────────────────────────────────

// GET /api/weather-kma/current 응답 (초단기실황)
export interface CurrentWeather {
  baseDate: string; // 발표 날짜 'YYYYMMDD'
  baseTime: string; // 발표 시각 'HHMM'
  nx: number; // 격자 X
  ny: number; // 격자 Y
  temperature: number; // 기온 (℃)
  humidity: number; // 습도 (%)
  windSpeed: number; // 풍속 (m/s)
  rainfall1h: number; // 1시간 강수량 (mm)
  precipitationTypeCode: number; // 강수형태 코드 (0 없음, 1 비, 2 비/눈, 3 눈, 5 빗방울, 6 빗방울눈날림, 7 눈날림)
  precipitationType: string; // 강수형태 설명
}

// 단기예보의 한 시각
export interface HourlyForecast {
  date: string; // 'YYYYMMDD'
  time: string; // 'HHMM'
  temperature: number; // 기온 (℃)
  skyCode: number; // 하늘상태 코드 (1 맑음, 3 구름많음, 4 흐림)
  sky: string; // 하늘상태 설명
  precipitationTypeCode: number; // 강수형태 코드 (0 없음, 1 비, 2 비/눈, 3 눈, 4 소나기)
  precipitationType: string; // 강수형태 설명
  precipitationProbability: number; // 강수확률 (%)
  humidity: number; // 습도 (%)
  windSpeed: number; // 풍속 (m/s)
}

// 단기예보의 하루 요약
export interface DailyForecast {
  date: string; // 'YYYYMMDD'
  dayLabel: '오늘' | '내일' | '모레';
  minTemperature: number; // 최저기온 (℃)
  maxTemperature: number; // 최고기온 (℃)
  maxPrecipitationProbability: number; // 그날 최대 강수확률 (%)
  skyCode: number; // 대표 하늘상태 코드
  sky: string; // 대표 하늘상태 설명
  precipitationTypeCode: number; // 대표 강수형태 코드
  precipitationType: string; // 대표 강수형태 설명
}

// GET /api/weather-kma/forecast 응답 (단기예보)
export interface Forecast {
  baseDate: string;
  baseTime: string;
  nx: number;
  ny: number;
  daily: DailyForecast[]; // 오늘, 내일, 모레
  hourly: HourlyForecast[]; // 앞으로 24시간
}

// 위경도 (현재 위치)
export interface GeoLocation {
  latitude: number;
  longitude: number;
}
