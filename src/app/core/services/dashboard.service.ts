import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = environment.baseURL;

  constructor(private http: HttpClient) {}

  getAgentDashboardStats(countries: string = '13,14,16,17,38,56,72,74,81,82,84,97,99,103,105,107,117,123,129,132,150,153,170,188,189,190,195,203,204,215,220,221,222,223'): Observable<any> {
    return this.http.get(`${this.baseUrl}application/agentDashboard?universityCountry=${countries}`);
  }

  getImportantNotices(skip: number = 0, limit: number = 6): Observable<any> {
    const params = `referenceModule=notice,universityRequrement&countryId=99&showTo=agent&tenant=1&badgeStatus=iron&skip=${skip}&limit=${limit}`;
    return this.http.get(`${this.baseUrl}notice/agent?${params}`);
  }
}
