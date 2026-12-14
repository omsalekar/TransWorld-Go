import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { Destination, DestinationCategory } from '@shared/models';

export interface DestinationFilters {
  search?: string;
  category?: DestinationCategory | '';
  state?: string;
}

@Injectable({ providedIn: 'root' })
export class DestinationService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/destinations`;

  getAll(filters: DestinationFilters = {}): Observable<Destination[]> {
    let params = new HttpParams();

    if (filters.search) params = params.set('q', filters.search); // json-server full-text search
    if (filters.category) params = params.set('category', filters.category);
    if (filters.state) params = params.set('state', filters.state);

    return this.http.get<Destination[]>(this.url, { params });
  }

  getById(id: number): Observable<Destination> {
    return this.http.get<Destination>(`${this.url}/${id}`);
  }

  // Used by the admin panel later (TRV-27)
  create(destination: Omit<Destination, 'id'>): Observable<Destination> {
    return this.http.post<Destination>(this.url, destination);
  }

  update(id: number, destination: Partial<Destination>): Observable<Destination> {
    return this.http.patch<Destination>(`${this.url}/${id}`, destination);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}