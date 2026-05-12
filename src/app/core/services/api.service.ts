import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  private getBaseUrl(version: 'v1' | 'v2' | 'v3' | 'none' = 'v1'): string {
    switch (version) {
      case 'v1': return environment.baseURL;
      case 'v2': return environment.baseURLv2;
      case 'v3': return environment.baseURLv3;
      case 'none': return environment.baseURL2;
      default: return environment.baseURL;
    }
  }

  get<T>(endpoint: string, options?: { params?: HttpParams | { [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean> }, headers?: HttpHeaders, version?: 'v1' | 'v2' | 'v3' | 'none' }): Observable<T> {
    const url = this.getBaseUrl(options?.version) + endpoint;
    return this.http.get<T>(url, { params: options?.params, headers: options?.headers });
  }

  post<T>(endpoint: string, body: any, options?: { headers?: HttpHeaders, version?: 'v1' | 'v2' | 'v3' | 'none' }): Observable<T> {
    const url = this.getBaseUrl(options?.version) + endpoint;
    return this.http.post<T>(url, body, { headers: options?.headers });
  }

  put<T>(endpoint: string, body: any, options?: { headers?: HttpHeaders, version?: 'v1' | 'v2' | 'v3' | 'none' }): Observable<T> {
    const url = this.getBaseUrl(options?.version) + endpoint;
    return this.http.put<T>(url, body, { headers: options?.headers });
  }

  patch<T>(endpoint: string, body: any, options?: { headers?: HttpHeaders, version?: 'v1' | 'v2' | 'v3' | 'none' }): Observable<T> {
    const url = this.getBaseUrl(options?.version) + endpoint;
    return this.http.patch<T>(url, body, { headers: options?.headers });
  }

  delete<T>(endpoint: string, options?: { headers?: HttpHeaders, version?: 'v1' | 'v2' | 'v3' | 'none' }): Observable<T> {
    const url = this.getBaseUrl(options?.version) + endpoint;
    return this.http.delete<T>(url, { headers: options?.headers });
  }
}
