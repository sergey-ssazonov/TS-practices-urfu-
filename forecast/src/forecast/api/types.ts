export type TCitySearchItem = {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url: string;
};

export type THourlyForecastItem = {
  time: string;
  tempC: number;
  conditionText: string;
  iconUrl: string;
};

export type TWeatherForecast = {
  locationName: string;
  region: string;
  country: string;
  localtime: string;
  tempC: number;
  conditionText: string;
  iconUrl: string;
  hourly: THourlyForecastItem[];
};
