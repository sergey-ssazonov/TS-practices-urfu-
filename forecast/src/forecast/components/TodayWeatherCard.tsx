import { type FC } from 'react';

import type { TWeatherForecast } from '../api/types';

type TTodayWeatherCardProps = {
  forecast: TWeatherForecast;
};

export const TodayWeatherCard: FC<TTodayWeatherCardProps> = ({ forecast }) => {
  return (
    <div className="flex flex-col items-center gap-1 px-1">
      <div className="self-start">
        <div className="text-lg font-semibold">
          {forecast.locationName}
          {forecast.region ? `, ${forecast.region}` : ''}
        </div>
        <div className="text-sm text-gray-500">{forecast.country}</div>
      </div>

      {forecast.iconUrl && (
        <img
          src={forecast.iconUrl.replace('64x64', '128x128')}
          alt={forecast.conditionText}
          className="w-48 h-48"
        />
      )}
      <span className="text-5xl font-semibold leading-none">
        {Math.round(forecast.tempC)}°
      </span>
      <span className="text-2xl">{forecast.conditionText}</span>
    </div>
  );
};
