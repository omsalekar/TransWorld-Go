import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '@env/environment';
import { TravelPackage } from '@shared/models';

@Injectable({ providedIn: 'root' })
export class PackageService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/packages`;

  getAll(): Observable<TravelPackage[]> {
    return this.http.get<TravelPackage[]>(this.url);
  }

  // Filtered on the client because json-server can't match a value inside an array reliably
  getByDestination(destinationId: number): Observable<TravelPackage[]> {
    return this.getAll().pipe(
      map((list) => list.filter((p) => p.destinationIds.includes(destinationId)))
    );
  }
}