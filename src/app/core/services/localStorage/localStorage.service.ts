import { Injectable } from '@angular/core';
import { StorageConst } from '../../constants/storage.const';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class LocalStorageService {
    private access_token = StorageConst.access_token;
    private user_details = StorageConst.user_details;
    private refreshKey = StorageConst.refresh_token;
    private university_country = StorageConst.university_country;
    private all_countries = StorageConst.all_countries;
    private current_ip_location = StorageConst.current_ip_location;
    private upload_doc_restriction = StorageConst.upload_doc_restriction;
    private current_location_country = StorageConst.current_location_country;
    private university_country_list = StorageConst.university_country_list;
    private backUpUniCountry = StorageConst.backUpUniCountry;
    private getApplicationIdKey = StorageConst.applicationId;
    private newApplicationSelection = StorageConst.newApplicationSelection;


    checkProfileUpdate = new BehaviorSubject<boolean>(false);
    checkProfileUpdate$ = this.checkProfileUpdate.asObservable();

    checkFlagUpdate = new BehaviorSubject<any>({});
    checkFlagUpdate$ = this.checkFlagUpdate.asObservable();

    setKey(key: string, value: string): void {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(key, value);
        }
    }

    getKey(key: string): string | null {
        if (typeof localStorage !== 'undefined') {
            return localStorage.getItem(key);
        }
        return null;
    }

    setUser(token: string): void {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.user_details, JSON.stringify(token));
        }
    }

    getUser(): string | any {
        if (typeof localStorage !== 'undefined') {
            const user = localStorage.getItem(this.user_details);
            return user ? JSON.parse(user) : null;
        }
        return null;
    }

    setRefreshKey(token: string): void {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.refreshKey, token);
        }
    }

    getRefreshKey(): string | null {
        if (typeof localStorage !== 'undefined') {
            return localStorage.getItem(this.refreshKey);
        }
        return null;
    }

    removeKey(key: string): void {
        if (typeof localStorage !== 'undefined') {
            localStorage.removeItem(key);
        }
    }

    clearAll(): void {
        localStorage.removeItem(this.access_token);
        localStorage.removeItem(this.user_details);
        localStorage.removeItem(this.refreshKey);
        localStorage.removeItem(this.university_country);
        localStorage.removeItem(this.all_countries);
        localStorage.removeItem(this.current_ip_location);
        localStorage.removeItem(this.upload_doc_restriction);
        localStorage.removeItem(this.current_location_country);
        localStorage.removeItem(this.university_country_list);
        localStorage.removeItem(this.backUpUniCountry);
        localStorage.removeItem(this.getApplicationIdKey);
        localStorage.removeItem(this.newApplicationSelection);
    }

    isAuthenticated(): boolean {
        const token = this.getKey(this.access_token);
        return !!token;
    }

    setUniversityCountry(value: any): any {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.university_country, JSON.stringify(value));
        }
    }

    getUniversityCountry(): any {
        if (typeof localStorage !== 'undefined') {
            const val = localStorage.getItem(this.university_country);
            return val ? JSON.parse(val) : null;
        }
        return null;
    }

    setAllCountries(value: any): any {
        localStorage.setItem(this.all_countries, JSON.stringify(value));
    }

    getAllCountries(): any[] {
        const val = localStorage.getItem(this.all_countries);
        return val ? JSON.parse(val) : [];
    }

    setIPLocation(value: any): any {
        localStorage.setItem(this.current_ip_location, JSON.stringify(value));
    }

    getIPLocation(): any {
        const val = localStorage.getItem(this.current_ip_location);
        return val ? JSON.parse(val) : null;
    }

    setUploadDocRestriction(value: any): any {
        localStorage.setItem(
            this.upload_doc_restriction,
            JSON.stringify(value)
        );
    }

    getUploadDocRestriction(): any {
        const val = localStorage.getItem(this.upload_doc_restriction);
        return val ? JSON.parse(val) : null;
    }

    setCurrentLocationCountry(value: any): any {
        localStorage.setItem(
            this.current_location_country,
            JSON.stringify(value)
        );
    }

    getCurrentLocationCountry(): any {
        const val = localStorage.getItem(this.current_location_country);
        return val ? JSON.parse(val) : null;
    }

    setUniversityCountryList(value: any): any {
        localStorage.setItem(
            this.university_country_list,
            JSON.stringify(value)
        );
    }

    getUniversityCountryList(): any {
        const val = localStorage.getItem(this.university_country_list);
        return val ? JSON.parse(val) : null;
    }

    setPassportVerificationDetails(value: any): any {
        localStorage.setItem(
            StorageConst.passport_verification_details,
            JSON.stringify(value)
        );
    }

    getPassportVerificationDetails(): any {
        const val = this.getKey(StorageConst.passport_verification_details);
        return val ? JSON.parse(val) : '';
    }

    saveApplicationSelection(obj: any) {
        return localStorage.setItem(
            StorageConst.saveApplicationStorage,
            JSON.stringify(obj)
        );
    }
    getKeyv2(key: string): any {
        const data = localStorage.getItem(key);
        try {
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Invalid JSON in localStorage', e);
            return null;
        }
    }
    saveApplicationSelectionv2(obj: any): void {
        localStorage.setItem(
            StorageConst.saveApplicationStorage,
            JSON.stringify(obj)
        );
    }
    getApplicationSelection() {
        const val = localStorage.getItem(StorageConst.saveApplicationStorage);
        return val ? JSON.parse(val) : '';
    }

    setPagination(pgObj: any) {
        localStorage.setItem(
            StorageConst.paginationConst,
            JSON.stringify(pgObj)
        );
    }

    getPagination() {
        const val = localStorage.getItem(StorageConst.paginationConst);
        return val ? JSON.parse(val) : '';
    }

    set slectedUniversityCountrt(country: any) {
        this.checkFlagUpdate.next(country);
    }
    get slectedUniversityCountrt_obs() {
        return this.checkFlagUpdate.asObservable();
    }

    setUniversityCountryForCommission(value: any): any {
        localStorage.setItem(StorageConst.uniCountryForCommission, JSON.stringify(value));
    }

    getUniversityCountryForComission(): any {
        const val = localStorage.getItem(StorageConst.uniCountryForCommission);
        return val ? JSON.parse(val) : null;
    }

    setUpBackUpCountry(value: any): any {
        localStorage.setItem(this.backUpUniCountry, JSON.stringify(value));
    }

    getUpBackUpCountry(): any {
        const val = localStorage.getItem(this.backUpUniCountry);
        return val ? JSON.parse(val) : null;
    }

    getApplicationId(): string | null {
        const val = localStorage.getItem(this.getApplicationIdKey);
        return val ? JSON.parse(val) : null;
    }

    setNewApplicationSelection(value: any): any {
        localStorage.setItem(this.newApplicationSelection, JSON.stringify(value));
    }

    getNewApplicationSelection(): any | null {
        const val = localStorage.getItem(this.newApplicationSelection);
        return val ? JSON.parse(val) : null;
    }
}
