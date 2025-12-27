import { type FC } from 'react';

import type { THourlyForecastItem, TWeatherForecast } from '../api/types';
import { HourlyForecastStrip } from './HourlyForecastStrip';
import { TodayWeatherCard } from './TodayWeatherCard';

type TWeatherSectionProps = {
  forecast: TWeatherForecast | null;
  isLoading: boolean;
  error: string | null;
  hoursToRender: THourlyForecastItem[];
};

export const WeatherSection: FC<TWeatherSectionProps> = ({
  forecast,
  isLoading,
  error,
  hoursToRender,
}) => {
  return (
    <div className="mt-5">
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!forecast && !isLoading && (
        <div className="rounded-2xl border border-gray-200 px-4 py-6 text-sm text-gray-500">
          Введите город и нажмите Enter, либо выберите из подсказок.
        </div>
      )}

      {isLoading && (
        <div className="rounded-2xl border border-gray-200 px-4 py-6 text-sm text-gray-500">
          Загрузка погоды...
        </div>
      )}

      {forecast && (
        <div>
          <TodayWeatherCard forecast={forecast} />
          <HourlyForecastStrip hours={hoursToRender} />
        </div>
      )}
    </div>
  );
};
