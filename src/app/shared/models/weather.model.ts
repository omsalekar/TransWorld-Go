export interface CurrentWeather {
  temperature: number;      // °C
  feelsLike: number;        // °C
  humidity: number;         // %
  windSpeed: number;        // km/h
  code: number;             // WMO weather code
}

export interface DailyForecast {
  date: string;             // "2026-12-10"
  code: number;
  maxTemp: number;
  minTemp: number;
  rainChance: number;       // %
}

export interface WeatherForecast {
  current: CurrentWeather;
  daily: DailyForecast[];
}