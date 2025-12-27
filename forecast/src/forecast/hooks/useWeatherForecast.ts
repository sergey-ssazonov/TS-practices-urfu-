import { useMemo, useRef, useState } from 'react';

import { getForecast } from '../api/weatherApi';
import type { THourlyForecastItem, TWeatherForecast } from '../api/types';
import { getHourFromLocaltime } from '../utils/time';

type TUseWeatherForecastResult = {
  forecast: TWeatherForecast | null;
  isLoading: boolean;
  error: string | null;
  hoursToRender: THourlyForecastItem[];
  loadByQuery: (q: string) => Promise<TWeatherForecast | null>;
  loadByCoords: (lat: number, lon: number) => Promise<TWeatherForecast | null>;
  clearError: () => void;
};

export function useWeatherForecast(): TUseWeatherForecastResult {
  const [forecast, setForecast] = useState<TWeatherForecast | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeAbortRef = useRef<AbortController | null>(null);

  const hoursToRender = useMemo(() => {
    if (!forecast) return [];
    const currentHour = getHourFromLocaltime(forecast.localtime);
    const fromIndex = Math.min(
      Math.max(currentHour, 0),
      forecast.hourly.length
    );
    return forecast.hourly.slice(fromIndex, fromIndex + 16);
  }, [forecast]);

  async function loadByQuery(q: string): Promise<TWeatherForecast | null> {
    const cleaned = q.trim();
    if (!cleaned) return null;

    try {
      setError(null);
      setIsLoading(true);
      activeAbortRef.current?.abort();
      const controller = new AbortController();
      activeAbortRef.current = controller;

      const data = await getForecast(
        { q: cleaned },
        { signal: controller.signal }
      );
      setForecast(data);
      return data;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return null;
      setForecast(null);
      setError(e instanceof Error ? e.message : 'Ошибка загрузки погоды');
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  async function loadByCoords(
    lat: number,
    lon: number
  ): Promise<TWeatherForecast | null> {
    try {
      setError(null);
      setIsLoading(true);
      activeAbortRef.current?.abort();
      const controller = new AbortController();
      activeAbortRef.current = controller;

      const data = await getForecast(
        { lat, lon },
        { signal: controller.signal }
      );
      setForecast(data);
      return data;
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return null;
      setForecast(null);
      setError(e instanceof Error ? e.message : 'Ошибка загрузки погоды');
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  function clearError() {
    setError(null);
  }

  return {
    forecast,
    isLoading,
    error,
    hoursToRender,
    loadByQuery,
    loadByCoords,
    clearError,
  };
}
