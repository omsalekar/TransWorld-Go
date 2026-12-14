import { Injectable, computed, effect, signal } from '@angular/core';

const STORAGE_KEY = 'wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  // Private writable signal; only this service can change it
  private _ids = signal<number[]>(this.load());

  // Read-only view for everyone else
  readonly ids = this._ids.asReadonly();
  readonly count = computed(() => this._ids().length);

  constructor() {
    // Runs now and again whenever _ids changes: keeps localStorage in sync
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._ids()));
      } catch {
        // storage can be full or blocked; the wishlist still works in memory
      }
    });
  }

  has(id: number): boolean {
    return this._ids().includes(id);
  }

  toggle(id: number): void {
    // Always return a NEW array, because signals detect changes by reference
    this._ids.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
  }

  clear(): void {
    this._ids.set([]);
  }

  private load(): number[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      // Only accept an array of numbers; anything else is treated as broken data
      return Array.isArray(parsed) && parsed.every((x) => typeof x === 'number') ? parsed : [];
    } catch {
      return [];
    }
  }
}