import { type FC, useState } from 'react';

import type { TCitySearchItem } from './api/types';
import { CitySearchBar } from './components/CitySearchBar';
import { WeatherSection } from './components/WeatherSection';
import { useCitySearch } from './hooks/useCitySearch';
import { useWeatherForecast } from './hooks/useWeatherForecast';

export const Forecast: FC = () => {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isGeoLoading, setIsGeoLoading] = useState(false);
  const [externalError, setExternalError] = useState<string | null>(null);

  const { suggestions, isSearching } = useCitySearch(query, {
    enabled: isSearchFocused,
  });

  const {
    forecast,
    isLoading,
    error,
    hoursToRender,
    loadByQuery,
    loadByCoords,
    clearError,
  } = useWeatherForecast();

  function onSubmit() {
    setExternalError(null);
    clearError();
    void loadByQuery(query);
  }

  function onPickSuggestion(item: TCitySearchItem) {
    setExternalError(null);
    clearError();
    setQuery(
      `${item.name}${item.region ? `, ${item.region}` : ''}, ${item.country}`
    );
    void loadByCoords(item.lat, item.lon);
  }

  function onGeoClick() {
    if (!('geolocation' in navigator)) {
      setExternalError('Геолокация не поддерживается в этом браузере');
      return;
    }

    setExternalError(null);
    clearError();
    setIsGeoLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsGeoLoading(false);
        void loadByCoords(pos.coords.latitude, pos.coords.longitude).then(
          (data) => {
            if (data) setQuery(data.locationName);
          }
        );
      },
      (err) => {
        setIsGeoLoading(false);
        setExternalError(err.message || 'Не удалось получить геолокацию');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <section className="rounded-2xl bg-white w-[420px] p-5">
      <CitySearchBar
        query={query}
        onQueryChange={setQuery}
        suggestions={suggestions}
        isSearching={isSearching}
        onSubmit={onSubmit}
        onPickSuggestion={onPickSuggestion}
        onGeoClick={onGeoClick}
        geoDisabled={isGeoLoading || isLoading}
        onFocusChange={setIsSearchFocused}
      />

      <WeatherSection
        forecast={forecast}
        isLoading={isLoading}
        error={externalError ?? error}
        hoursToRender={hoursToRender}
      />
    </section>
  );
};
