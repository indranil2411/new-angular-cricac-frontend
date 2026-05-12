import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { LocalStorageService } from '../localStorage/localStorage.service';

@Injectable({
    providedIn: 'root',
})
export class AuthenticationService {
    private apiUrl = environment.baseURL;

    constructor(
        private http: HttpClient,
        private localStorageService: LocalStorageService
    ) { }

    loginV2(payload: any): Observable<any> {
        return this.http.post(`${this.apiUrl}agentAuth/login`, payload);
    }

    logout(payload: any): Observable<any> {
        return this.http.post(`${this.apiUrl}agentAuth/logout`, payload);
    }

    getAccessToken(refreshToken: string): Observable<any> {
        return this.http.post(`${this.apiUrl}agentAuth/refreshWebToken`, { token: refreshToken });
    }

    termsAndCondition(email: string, tenantId: string): Observable<any> {
        return this.http.get(`${this.apiUrl}agents/checkTermsAndCond?email=${email}&tenantId=${tenantId}`);
    }

    checkShowTechnicalSupportButtonOrNot(): Observable<any> {
        return this.http.get(`${this.apiUrl}tenant?skip=0&limit=10&id=1`);
    }

    // Add other methods as needed
}
