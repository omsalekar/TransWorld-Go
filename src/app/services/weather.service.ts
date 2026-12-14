import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { WeatherForecast } from '@shared/models';

// Only the parts of the Open-Meteo response that we use
interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  getForecast(latitude: number, longitude: number): Observable<WeatherForecast> {
    const params = new HttpParams()
      .set('latitude', latitude)
      .set('longitude', longitude)
      .set(
        'current',
        'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code'
      )
      .set(
        'daily',
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
      )
      .set('timezone', 'auto')
      .set('forecast_days', 5);

    return this.http
      .get<OpenMeteoResponse>(`${environment.weatherApiUrl}/forecast`, { params })
      .pipe(
        map((res) => ({
          current: {
            temperature: Math.round(res.current.temperature_2m),
            feelsLike: Math.round(res.current.apparent_temperature),
            humidity: res.current.relative_humidity_2m,
            windSpeed: Math.round(res.current.wind_speed_10m),
            code: res.current.weather_code,
          },
          daily: res.daily.time.map((date, i) => ({
            date,
            code: res.daily.weather_code[i],
            maxTemp: Math.round(res.daily.temperature_2m_max[i]),
            minTemp: Math.round(res.daily.temperature_2m_min[i]),
            rainChance: res.daily.precipitation_probability_max[i] ?? 0,
          })),
        }))
      );
  }
}

// Turns a WMO weather code into an icon and a label
export function describeWeather(code: number): { icon: string; label: string } {
  if (code === 0) return { icon: '☀️', label: 'Clear sky' };
  if (code <= 2) return { icon: '⛅', label: 'Partly cloudy' };
  if (code === 3) return { icon: '☁️', label: 'Overcast' };
  if (code <= 48) return { icon: '🌫️', label: 'Foggy' };
  if (code <= 57) return { icon: '🌦️', label: 'Drizzle' };
  if (code <= 67) return { icon: '🌧️', label: 'Rain' };
  if (code <= 77) return { icon: '❄️', label: 'Snow' };
  if (code <= 82) return { icon: '🌧️', label: 'Rain showers' };
  if (code <= 86) return { icon: '❄️', label: 'Snow showers' };
  return { icon: '⛈️', label: 'Thunderstorm' };
}