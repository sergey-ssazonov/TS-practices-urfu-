import { useEffect, useRef, useState } from 'react';

import { searchCities } from '../api/weatherApi';
import type { TCitySearchItem } from '../api/types';

type TUseCitySearchResult = {
  suggestions: TCitySearchItem[];
  isSearching: boolean;
};

export function useCitySearch(
  query: string,
  options: { enabled: boolean; debounceMs?: number } = { enabled: true }
): TUseCitySearchResult {
  const [suggestions, setSuggestions] = useState<TCitySearchItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const activeAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const q = query.trim();

    if (!options.enabled || q.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        setIsSearching(true);
        activeAbortRef.current?.abort();
        const controller = new AbortController();
        activeAbortRef.current = controller;

        const items = await searchCities(q, { signal: controller.signal });
        setSuggestions(items.slice(0, 8));
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, options.debounceMs ?? 250);

    return () => {
      window.clearTimeout(timer);
      activeAbortRef.current?.abort();
    };
  }, [options.debounceMs, options.enabled, query]);

  return { suggestions, isSearching };
}
