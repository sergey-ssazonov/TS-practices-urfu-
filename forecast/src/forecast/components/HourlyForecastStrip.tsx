import { type FC } from 'react';

import type { THourlyForecastItem } from '../api/types';
import { formatHourLabel } from '../utils/time';

type THourlyForecastStripProps = {
  hours: THourlyForecastItem[];
};

export const HourlyForecastStrip: FC<THourlyForecastStripProps> = ({
  hours,
}) => {
  return (
      <div className="mt-3 overflow-x-auto pb-2">
        <div className="flex gap-3 min-w-max">
          {hours.map((h, index) => (
            <div
              key={h.time}
              className="min-h-14 flex flex-col items-center"
            >
              <div className="text-sm font-semibold">
                {index === 0 ? 'Сейчас' : formatHourLabel(h.time)}
              </div>
              {h.iconUrl ? (
                <img
                  src={h.iconUrl}
                  alt={h.conditionText}
                  className="w-10 h-10"
                />
              ) : null}
              <div className="text-sm">
                {Math.round(h.tempC)}°
              </div>
            </div>
          ))}
        </div>
      </div>
  );
};
