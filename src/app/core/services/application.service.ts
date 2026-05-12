import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  constructor(private api: ApiService) { }

  getApplications(params: any = {}): Observable<any> {
    let httpParams = new HttpParams();

    // Default country filter if none provided (matching user request)
    if (!params.universityCountry) {
      params.universityCountry = '13,14,16,17,38,56,72,74,81,82,84,97,99,103,105,107,117,123,129,132,150,153,170,188,189,190,195,203,204,215,220,221,222,223';
    }

    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
        httpParams = httpParams.set(key, params[key]);
      }
    });

    return this.api.get('application', { params: httpParams, version: 'v2' });
  }
}
