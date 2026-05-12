import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(private api: ApiService) {}

  getAgentDashboardStats(countries: string = '13,14,16,17,38,56,72,74,81,82,84,97,99,103,105,107,117,123,129,132,150,153,170,188,189,190,195,203,204,215,220,221,222,223'): Observable<any> {
    const params = new HttpParams().set('universityCountry', countries);
    return this.api.get('application/agentDashboard', { params });
  }

  getImportantNotices(skip: number = 0, limit: number = 6): Observable<any> {
    const params = new HttpParams()
      .set('referenceModule', 'notice,universityRequrement')
      .set('countryId', '99')
      .set('showTo', 'agent')
      .set('tenant', '1')
      .set('badgeStatus', 'iron')
      .set('skip', skip.toString())
      .set('limit', limit.toString());
      
    return this.api.get('notice/agent', { params });
  }
}
