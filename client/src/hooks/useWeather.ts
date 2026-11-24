import { useState, useCallback, useEffect } from 'react';
import { weatherApi } from '../services/weatherApi';
import { getCurrentLocation } from '../services/location';
import type { CurrentWeather, Forecast, GeoLocation } from '../types/weather';

// 에러 객체에서 메시지를 꺼낸다 (catch로 잡힌 값은 Error가 아닐 수도 있어서 타입이 unknown)
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export function useWeather() {
  // 현재 날씨 데이터 (아직 없으면 null)
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  // 예보 데이터 (오늘/내일/모레 + 시간별)
  const [forecast, setForecast] = useState<Forecast | null>(null);
  // 로딩 중 여부
  const [loading, setLoading] = useState(false);
  // 현재 날씨 에러 메시지
  const [error, setError] = useState<string | null>(null);
  // 예보 에러 메시지 (예보만 실패해도 현재 날씨는 보여주기 위해 따로 관리)
  const [forecastError, setForecastError] = useState<string | null>(null);
  // 위치 안내 문구 (위치를 못 가져와서 기본 위치를 쓸 때 표시)
  const [locationNotice, setLocationNotice] = useState<string | null>(null);

  // 현재 위치로 날씨와 예보를 불러온다
  const fetchWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    setForecastError(null);
    setLocationNotice(null);

    // 1단계: 위치 가져오기 (실패해도 기본 위치로 계속 진행)
    let location: GeoLocation | null = null;
    try {
      location = await getCurrentLocation();
    } catch (locationError) {
      setLocationNotice(`${getErrorMessage(locationError)}. 기본 위치(서울 종로)로 보여드려요.`);
    }

    // 2단계: 현재 날씨와 예보를 동시에 요청
    // Promise.all은 하나라도 실패하면 전체가 실패하므로,
    // 각각의 성공/실패를 따로 받을 수 있는 Promise.allSettled를 쓴다
    const [weatherResult, forecastResult] = await Promise.allSettled([
      weatherApi.getCurrentWeather(location),
      weatherApi.getForecast(location),
    ]);

    // 현재 날씨 결과 반영
    if (weatherResult.status === 'fulfilled') {
      setWeather(weatherResult.value);
    } else {
      setWeather(null);
      setError(getErrorMessage(weatherResult.reason));
    }

    // 예보 결과 반영
    if (forecastResult.status === 'fulfilled') {
      setForecast(forecastResult.value);
    } else {
      setForecast(null);
      setForecastError(getErrorMessage(forecastResult.reason));
    }

    setLoading(false);
  }, []);

  // 화면이 처음 열릴 때 한 번 자동으로 불러온다
  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return { weather, forecast, loading, error, forecastError, locationNotice, fetchWeather };
}
