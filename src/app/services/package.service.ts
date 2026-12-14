import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { TravelPackage, TripType } from '@shared/models';

export interface PackageFilters {
  search?: string;
  tripType?: TripType | '';
  minPrice?: number;
  maxPrice?: number;
  minDays?: number;
  maxDays?: number;
  destinationId?: number;
  sortBy?: 'price' | 'durationDays' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

@Injectable({ providedIn: 'root' })
export class PackageService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/packages`;

  getAll(filters: PackageFilters = {}): Observable<TravelPackage[]> {
    let params = new HttpParams();

    if (filters.search) params = params.set('q', filters.search);
    if (filters.tripType) params = params.set('tripType', filters.tripType);
    if (filters.minPrice != null) params = params.set('price_gte', filters.minPrice);
    if (filters.maxPrice != null) params = params.set('price_lte', filters.maxPrice);
    if (filters.minDays != null) params = params.set('durationDays_gte', filters.minDays);
    if (filters.maxDays != null) params = params.set('durationDays_lte', filters.maxDays);
    if (filters.sortBy) {
      params = params.set('_sort', filters.sortBy).set('_order', filters.sortOrder ?? 'asc');
    }

    return this.http.get<TravelPackage[]>(this.url, { params }).pipe(
      // json-server can't match a value inside an array, so this filter runs on the client
      map((list) =>
        filters.destinationId != null
          ? list.filter((p) => p.destinationIds.includes(filters.destinationId!))
          : list
      )
    );
  }

  getFeatured(): Observable<TravelPackage[]> {
    const params = new HttpParams().set('featured', true);
    return this.http.get<TravelPackage[]>(this.url, { params });
  }

  // Still used by the destination detail page (TRV-09)
  getByDestination(destinationId: number): Observable<TravelPackage[]> {
    return this.getAll({ destinationId });
  }

  getById(id: number): Observable<TravelPackage> {
    return this.http.get<TravelPackage>(`${this.url}/${id}`);
  }

  create(travelPackage: Omit<TravelPackage, 'id'>): Observable<TravelPackage> {
    return this.http.post<TravelPackage>(this.url, travelPackage);
  }

  update(id: number, changes: Partial<TravelPackage>): Observable<TravelPackage> {
    return this.http.patch<TravelPackage>(`${this.url}/${id}`, changes);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}