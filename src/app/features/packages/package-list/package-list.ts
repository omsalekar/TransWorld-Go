import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { catchError, debounceTime, map, of, startWith, switchMap, tap } from 'rxjs';
import { DestinationService } from '@services/destination.service';
import { PackageFilters, PackageService } from '@services/package.service';
import { Destination, TravelPackage, TripType } from '@shared/models';
import { WishlistButton } from '@shared/components/wishlist-button/wishlist-button';

// imports: [..., WishlistButton],

interface Range {
  min?: number;
  max?: number;
}

const BUDGETS: Record<string, Range> = {
  any: {},
  low: { max: 20000 },
  mid: { min: 20000, max: 30000 },
  high: { min: 30000 },
};

const DURATIONS: Record<string, Range> = {
  any: {},
  short: { max: 4 },
  medium: { min: 5, max: 6 },
  long: { min: 7 },
};

const SORTS: Record<string, Pick<PackageFilters, 'sortBy' | 'sortOrder'>> = {
  default: {},
  priceAsc: { sortBy: 'price', sortOrder: 'asc' },
  priceDesc: { sortBy: 'price', sortOrder: 'desc' },
  rating: { sortBy: 'rating', sortOrder: 'desc' },
  duration: { sortBy: 'durationDays', sortOrder: 'asc' },
};

@Component({
  selector: 'app-package-list',
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    WishlistButton,
  ],
  templateUrl: './package-list.html',
  styleUrl: './package-list.scss',
})
export class PackageList {
  private packageService = inject(PackageService);
  private destinationService = inject(DestinationService);

  tripTypes: TripType[] = ['Heritage', 'Spiritual', 'Corporate', 'Adventure'];
  destinations = signal<Destination[]>([]);

  filters = new FormGroup({
    search: new FormControl('', { nonNullable: true }),
    tripType: new FormControl<TripType | ''>('', { nonNullable: true }),
    destinationId: new FormControl<number | null>(null),
    budget: new FormControl('any', { nonNullable: true }),
    duration: new FormControl('any', { nonNullable: true }),
    sort: new FormControl('default', { nonNullable: true }),
  });

  packages = signal<TravelPackage[]>([]);
  loading = signal(true);
  error = signal(false);

  constructor() {
    // Fill the destination dropdown once
    this.destinationService.getAll().subscribe((list) => this.destinations.set(list));

    // Reload whenever a filter changes (search waits 300 ms after typing stops)
    this.filters.valueChanges
      .pipe(
        debounceTime(300),
        startWith(null),
        map(() => this.buildFilters()),
        tap(() => {
          this.loading.set(true);
          this.error.set(false);
        }),
        switchMap((filters) =>
          this.packageService.getAll(filters).pipe(
            catchError(() => {
              this.error.set(true);
              return of([] as TravelPackage[]);
            })
          )
        ),
        takeUntilDestroyed()
      )
      .subscribe((list) => {
        this.packages.set(list);
        this.loading.set(false);
      });
  }

  // Turns the form values into the filters that PackageService understands
  private buildFilters(): PackageFilters {
    const f = this.filters.getRawValue();
    const budget = BUDGETS[f.budget];
    const duration = DURATIONS[f.duration];

    return {
      search: f.search,
      tripType: f.tripType,
      destinationId: f.destinationId ?? undefined,
      minPrice: budget.min,
      maxPrice: budget.max,
      minDays: duration.min,
      maxDays: duration.max,
      ...SORTS[f.sort],
    };
  }

  clearFilters() {
    this.filters.reset({
      search: '',
      tripType: '',
      destinationId: null,
      budget: 'any',
      duration: 'any',
      sort: 'default',
    });
  }

  retry() {
    this.filters.setValue(this.filters.getRawValue()); // triggers a reload
  }
}