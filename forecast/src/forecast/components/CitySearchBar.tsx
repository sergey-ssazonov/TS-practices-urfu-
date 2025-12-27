import { type FC, useState } from 'react';

import ButtonGeo from './ButtonGeo';
import type { TCitySearchItem } from '../api/types';

type TCitySearchBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  suggestions: TCitySearchItem[];
  isSearching: boolean;
  onSubmit: () => void;
  onPickSuggestion: (item: TCitySearchItem) => void;
  onGeoClick: () => void;
  geoDisabled?: boolean;
  onFocusChange?: (isFocused: boolean) => void;
};

export const CitySearchBar: FC<TCitySearchBarProps> = ({
  query,
  onQueryChange,
  suggestions,
  isSearching,
  onSubmit,
  onPickSuggestion,
  onGeoClick,
  geoDisabled,
  onFocusChange,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  function setFocus(value: boolean) {
    setIsFocused(value);
    onFocusChange?.(value);
  }

  return (
    <header className="flex gap-3 items-start relative">
      <form
        className="flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          setFocus(false);
          onSubmit();
        }}
      >
        <div className="relative">
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => {
              window.setTimeout(() => setFocus(false), 120);
            }}
            placeholder="Введите ваш город..."
            className="px-5 py-4 rounded-2xl border border-gray-400 h-11 w-full"
            autoComplete="off"
          />

          {isFocused && (isSearching || suggestions.length > 0) ? (
            <div className="absolute z-10 mt-2 w-full rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              {isSearching ? (
                <div className="px-4 py-3 text-sm text-gray-500">Поиск...</div>
              ) : null}

              {suggestions.map((s) => (
                <button
                  key={`${s.id}-${s.lat}-${s.lon}`}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setFocus(false);
                    onPickSuggestion(s);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50"
                >
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-xs text-gray-500">
                    {s.region ? `${s.region}, ` : ''}
                    {s.country}
                  </div>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </form>

      <ButtonGeo onClick={onGeoClick} disabled={geoDisabled} />
    </header>
  );
};
