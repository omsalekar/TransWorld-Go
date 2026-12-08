import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private activeRequests = signal(0);

  // true while at least one request is running
  isLoading = computed(() => this.activeRequests() > 0);

  show() {
    this.activeRequests.update((n) => n + 1);
  }

  hide() {
    this.activeRequests.update((n) => Math.max(0, n - 1));
  }
}