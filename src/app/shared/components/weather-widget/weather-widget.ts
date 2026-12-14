import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, of, switchMap, tap } from 'rxjs';
import { WeatherForecast } from '@shared/models';
import { WeatherService, describeWeather } from '@services/weather.service';

@Component({
  selector: 'app-weather-widget',
  imports: [DatePipe, MatProgressSpinnerModule],
  templateUrl: './weather-widget.html',
  styleUrl: './weather-widget.scss',
})
export class WeatherWidget {
  private weatherService = inject(WeatherService);

  latitude = input.required<number>();
  longitude = input.required<number>();

  forecast = signal<WeatherForecast | null>(null);
  loading = signal(true);
  failed = signal(false);

  describe = describeWeather;

  constructor() {
    // Reloads whenever the destination (and so the coordinates) changes
    toObservable(computed(() => ({ lat: this.latitude(), lon: this.longitude() })))
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.failed.set(false);
        }),
        switchMap(({ lat, lon }) =>
          this.weatherService.getForecast(lat, lon).pipe(catchError(() => of(null)))
        ),
        takeUntilDestroyed()
      )
      .subscribe((result) => {
        this.forecast.set(result);
        this.failed.set(result === null);
        this.loading.set(false);
      });
  }
}