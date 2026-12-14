import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, of } from 'rxjs';
import { PackageService } from '@services/package.service';
import { WishlistService } from '@services/wishlist.service';
import { WishlistButton } from '@shared/components/wishlist-button/wishlist-button';
import { TravelPackage } from '@shared/models';

@Component({
  selector: 'app-wishlist',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    WishlistButton,
  ],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.scss',
})
export class Wishlist {
  private packageService = inject(PackageService);
  wishlist = inject(WishlistService);

  allPackages = signal<TravelPackage[]>([]);
  loading = signal(true);
  error = signal(false);

  // Depends on two signals, so it updates when packages load OR when a heart is toggled
  saved = computed(() => {
    const ids = this.wishlist.ids();
    return this.allPackages().filter((p) => ids.includes(p.id));
  });

  constructor() {
    this.packageService
      .getAll()
      .pipe(
        catchError(() => {
          this.error.set(true);
          return of([] as TravelPackage[]);
        })
      )
      .subscribe((list) => {
        this.allPackages.set(list);
        this.loading.set(false);
      });
  }
}