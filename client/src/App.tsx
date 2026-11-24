import { WeatherCard } from './components/WeatherCard/WeatherCard';
import { OutfitCard } from './components/OutfitCard/OutfitCard';
import { ForecastCard } from './components/ForecastCard/ForecastCard';
import { useWeather } from './hooks/useWeather';
import { recommendOutfit } from './utils/outfit';
import type { OutfitInput, OutfitRecommendation } from './utils/outfit';
import type { CurrentWeather, DailyForecast, Forecast } from './types/weather';
import './App.css';

// 현재 날씨 + 오늘 예보를 옷차림 추천 함수에 넘길 모양으로 만든다
// 예보를 못 받았으면 예보 값들은 null로 넘긴다
function buildOutfitInput(weather: CurrentWeather, forecast: Forecast | null): OutfitInput {
  // 오늘 예보 (daily 첫 번째가 '오늘')
  let today: DailyForecast | null = null;
  if (forecast && forecast.daily.length > 0 && forecast.daily[0].dayLabel === '오늘') {
    today = forecast.daily[0];
  }

  return {
    currentTemperature: weather.temperature,
    minTemperature: today ? today.minTemperature : null,
    maxTemperature: today ? today.maxTemperature : null,
    maxPrecipitationProbability: today ? today.maxPrecipitationProbability : null,
  };
}

function App() {
  // 현재 위치 날씨와 예보 (화면이 열리면 자동으로 불러온다)
  const { weather, forecast, loading, error, forecastError, locationNotice, fetchWeather } = useWeather();

  // 현재 날씨가 있을 때만 옷차림을 계산한다
  let outfitRecommendation: OutfitRecommendation | null = null;
  if (weather) {
    outfitRecommendation = recommendOutfit(buildOutfitInput(weather, forecast));
  }

  return (
    <div className="app">
      <h1>날씨 앱</h1>

      {/* 다시 불러오기 버튼 */}
      <button className="refresh-button" onClick={fetchWeather} disabled={loading}>
        {loading ? '불러오는 중...' : '새로고침'}
      </button>

      {/* 위치를 못 가져왔을 때 안내 */}
      {locationNotice && <p className="notice">{locationNotice}</p>}

      {/* 현재 날씨 에러 메시지 */}
      {error && <p className="error">{error}</p>}

      {/* 현재 날씨 → 옷차림 → 예보 순서 (가장 궁금한 것부터) */}
      <WeatherCard weather={weather} />
      <OutfitCard recommendation={outfitRecommendation} />
      <ForecastCard forecast={forecast} errorMessage={forecastError} />
    </div>
  );
}

export default App;
