import type { TCitySearchItem, TWeatherForecast } from './types';

type TWeatherApiCondition = {
  text: string;
  icon: string;
};

type TWeatherApiLocation = {
  name: string;
  region: string;
  country: string;
  localtime: string;
};

type TWeatherApiCurrent = {
  temp_c: number;
  condition: TWeatherApiCondition;
};

type TWeatherApiHour = {
  time: string;
  temp_c: number;
  condition: TWeatherApiCondition;
};

type TWeatherApiForecastDay = {
  hour: TWeatherApiHour[];
};

type TWeatherApiForecastResponse = {
  location: TWeatherApiLocation;
  current: TWeatherApiCurrent;
  forecast: {
    forecastday: TWeatherApiForecastDay[];
  };
};

const WEATHER_API_BASE_URL = 'https://api.weatherapi.com/v1';

function getApiKey(): string {
  const apiKey = (
    import.meta.env as unknown as Record<string, string | undefined>
  ).VITE_WEATHER_API_KEY;

  if (!apiKey) {
    throw new Error('Missing VITE_WEATHER_API_KEY');
  }

  return apiKey;
}

function toIconUrl(icon: string): string {
  if (!icon) return '';
  if (icon.startsWith('//')) return `https:${icon}`;
  return icon;
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `WeatherAPI error ${res.status}: ${text || res.statusText}`
    );
  }

  return (await res.json()) as T;
}

export async function searchCities(
  query: string,
  options?: { signal?: AbortSignal }
): Promise<TCitySearchItem[]> {
  const q = query.trim();
  if (!q) return [];

  const apiKey = getApiKey();
  const url = `${WEATHER_API_BASE_URL}/search.json?key=${encodeURIComponent(
    apiKey
  )}&q=${encodeURIComponent(q)}`;

  return await getJson<TCitySearchItem[]>(url, options?.signal);
}

export async function getForecast(
  input: { q: string } | { lat: number; lon: number },
  options?: { signal?: AbortSignal }
): Promise<TWeatherForecast> {
  const apiKey = getApiKey();
  const q =
    'q' in input
      ? input.q.trim()
      : `${input.lat.toFixed(6)},${input.lon.toFixed(6)}`;

  if (!q) {
    throw new Error('Missing location query');
  }

  const url = `${WEATHER_API_BASE_URL}/forecast.json?key=${encodeURIComponent(
    apiKey
  )}&q=${encodeURIComponent(q)}&days=1&aqi=no&alerts=no&lang=ru`;

  const data = await getJson<TWeatherApiForecastResponse>(url, options?.signal);
  const hours = data.forecast.forecastday[0]?.hour ?? [];

  return {
    locationName: data.location.name,
    region: data.location.region,
    country: data.location.country,
    localtime: data.location.localtime,
    tempC: data.current.temp_c,
    conditionText: data.current.condition.text,
    iconUrl: toIconUrl(data.current.condition.icon),
    hourly: hours.map((h) => ({
      time: h.time,
      tempC: h.temp_c,
      conditionText: h.condition.text,
      iconUrl: toIconUrl(h.condition.icon),
    })),
  };
}
