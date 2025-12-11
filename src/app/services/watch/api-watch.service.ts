import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Watch } from '../../Shared/models/Watch';

/**
 * ApiWatchService
 * - Fetches watches from a backend API following the existing Watch schema.
 * - Replace `API_BASE_URL` with your real endpoint.
 */
@Injectable({ providedIn: 'root' })
export class ApiWatchService {
  // Example base URL; consider moving to environment.ts
  private readonly API_BASE_URL = '/api';

  constructor(private http: HttpClient) {}

  /**
   * GET /api/watches
   */
  getAll(): Observable<Watch[]> {
    return this.http.get<Watch[]>(`${this.API_BASE_URL}/watches`);
  }

  /**
   * GET /api/watches?tag=Luxury
   */
  getAllByTag(tag: string): Observable<Watch[]> {
    const url = `${this.API_BASE_URL}/watches`;
    const params = { tag };
    return this.http.get<Watch[]>(url, { params });
  }

  /**
   * GET /api/watches?search=poedagar
   */
  searchByName(search: string): Observable<Watch[]> {
    const url = `${this.API_BASE_URL}/watches`;
    const params = { search };
    return this.http.get<Watch[]>(url, { params });
  }
}
