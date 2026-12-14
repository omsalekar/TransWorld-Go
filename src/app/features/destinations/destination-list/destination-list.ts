import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { catchError, debounceTime, map, of, startWith, switchMap, tap } from 'rxjs';
import { DestinationService } from '@services/destination.service';
import { Destination, DestinationCategory } from '@shared/models';

@Component({
  selector: 'app-destination-list',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatSelectModule,
  ],
  templateUrl: './destination-list.html',
  styleUrl: './destination-list.scss',
})
export class DestinationList {
  private destinationService = inject(DestinationService);

  categories: DestinationCategory[] = ['Fort', 'Temple', 'Heritage', 'Spiritual', 'Nature'];
  states = signal<string[]>([]);

  filters = new FormGroup({
    search: new FormControl('', { nonNullable: true }),
    category: new FormControl<DestinationCategory | ''>('', { nonNullable: true }),
    state: new FormControl('', { nonNullable: true }),
  });

  destinations = signal<Destination[]>([]);
  loading = signal(true);
  error = signal(false);

  pageIndex = signal(0);
  pageSize = signal(6);
  paged = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.destinations().slice(start, start + this.pageSize());
  });

  constructor() {
    // Fill the state dropdown once, using all destinations
    this.destinationService.getAll().subscribe({
      next: (list) => this.states.set([...new Set(list.map((d) => d.state))].sort()),
    });

    // Reload whenever a filter changes (search waits 300 ms after typing stops)
    this.filters.valueChanges
      .pipe(
        debounceTime(300),
        startWith(null),
        map(() => this.filters.getRawValue()),
        tap(() => {
          this.loading.set(true);
          this.error.set(false);
          this.pageIndex.set(0);
        }),
        switchMap((f) =>
          this.destinationService.getAll(f).pipe(
            catchError(() => {
              this.error.set(true);
              return of([] as Destination[]);
            })
          )
        ),
        takeUntilDestroyed()
      )
      .subscribe((list) => {
        this.destinations.set(list);
        this.loading.set(false);
      });
  }

  onPage(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  clearFilters() {
    this.filters.reset({ search: '', category: '', state: '' });
  }

  retry() {
    this.filters.setValue(this.filters.getRawValue()); // triggers a reload
  }
}