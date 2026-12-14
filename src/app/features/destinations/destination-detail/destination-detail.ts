import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, forkJoin, of, switchMap, tap } from 'rxjs';
import { DestinationService } from '@services/destination.service';
import { PackageService } from '@services/package.service';
import { Destination, TravelPackage } from '@shared/models';
import { WeatherWidget } from '@shared/components/weather-widget/weather-widget';

// imports: [..., MatProgressSpinnerModule, WeatherWidget],
@Component({
  selector: 'app-destination-detail',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    WeatherWidget,
  ],
  templateUrl: './destination-detail.html',
  styleUrl: './destination-detail.scss',
})
export class DestinationDetail {
  private destinationService = inject(DestinationService);
  private packageService = inject(PackageService);

  // Bound from the route (:id) because of withComponentInputBinding() in app.config.ts
  id = input.required<string>();

  destination = signal<Destination | null>(null);
  packages = signal<TravelPackage[]>([]);
  loading = signal(true);
  notFound = signal(false);

  // Picsum gives a different image per seed, so we build 4 gallery photos from the name
  gallery = computed(() => {
    const d = this.destination();
    if (!d) return [];
    const seed = d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return [1, 2, 3, 4].map((n) => ({
      src: `https://picsum.photos/seed/${seed}-${n}/800/500`,
      alt: `${d.name} photo ${n}`,
    }));
  });

  constructor() {
    toObservable(this.id)
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.notFound.set(false);
        }),
        switchMap((id) =>
          forkJoin({
            destination: this.destinationService.getById(Number(id)),
            packages: this.packageService.getByDestination(Number(id)),
          }).pipe(catchError(() => of(null)))
        ),
        takeUntilDestroyed()
      )
      .subscribe((result) => {
        if (result) {
          this.destination.set(result.destination);
          this.packages.set(result.packages);
        } else {
          this.destination.set(null);
          this.notFound.set(true);
        }
        this.loading.set(false);
      });
  }
}