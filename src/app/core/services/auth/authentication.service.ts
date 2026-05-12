import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api.service';
import { LocalStorageService } from '../localStorage/localStorage.service';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class AuthenticationService {
    constructor(
        private api: ApiService,
        private localStorageService: LocalStorageService
    ) { }

    loginV2(payload: any): Observable<any> {
        return this.api.post('agentAuth/login', payload);
    }

    logout(payload: any): Observable<any> {
        return this.api.post('agentAuth/logout', payload);
    }

    getAccessToken(refreshToken: string): Observable<any> {
        return this.api.post('agentAuth/refreshWebToken', { token: refreshToken });
    }

    termsAndCondition(email: string, tenantId: string): Observable<any> {
        const params = new HttpParams()
            .set('email', email)
            .set('tenantId', tenantId);
        return this.api.get('agents/checkTermsAndCond', { params });
    }

    checkShowTechnicalSupportButtonOrNot(): Observable<any> {
        const params = new HttpParams()
            .set('skip', '0')
            .set('limit', '10')
            .set('id', '1');
        return this.api.get('tenant', { params });
    }
}
