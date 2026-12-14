import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WishlistService } from '@services/wishlist.service';

@Component({
  selector: 'app-wishlist-button',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './wishlist-button.html',
  styleUrl: './wishlist-button.scss',
})
export class WishlistButton {
  wishlist = inject(WishlistService);
  packageId = input.required<number>();

  toggle() {
    this.wishlist.toggle(this.packageId());
  }
}