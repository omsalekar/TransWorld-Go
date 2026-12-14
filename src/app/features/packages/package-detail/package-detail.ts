import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, forkJoin, of, switchMap, tap } from 'rxjs';
import { DestinationService } from '@services/destination.service';
import { PackageService } from '@services/package.service';
import { Destination, TravelPackage } from '@shared/models';
import { WishlistButton } from '@shared/components/wishlist-button/wishlist-button';

// imports: [..., WishlistButton],

@Component({
  selector: 'app-package-detail',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatProgressSpinnerModule,
    WishlistButton,
  ],
  templateUrl: './package-detail.html',
  styleUrl: './package-detail.scss',
})
export class PackageDetail {
  private packageService = inject(PackageService);
  private destinationService = inject(DestinationService);

  // Bound from the route (:id) because of withComponentInputBinding()
  id = input.required<string>();

  travelPackage = signal<TravelPackage | null>(null);
  destinations = signal<Destination[]>([]);
  loading = signal(true);
  notFound = signal(false);

  constructor() {
    toObservable(this.id)
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.notFound.set(false);
        }),
        switchMap((id) =>
          this.packageService.getById(Number(id)).pipe(
            // load the destinations this trip covers
            switchMap((pkg) =>
              forkJoin({
                pkg: of(pkg),
                destinations: forkJoin(
                  pkg.destinationIds.map((destId) => this.destinationService.getById(destId))
                ),
              })
            ),
            catchError(() => of(null))
          )
        ),
        takeUntilDestroyed()
      )
      .subscribe((result) => {
        if (result) {
          this.travelPackage.set(result.pkg);
          this.destinations.set(result.destinations);
        } else {
          this.travelPackage.set(null);
          this.destinations.set([]);
          this.notFound.set(true);
        }
        this.loading.set(false);
      });
  }
}