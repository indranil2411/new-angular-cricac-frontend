import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { CanActivate } from '@angular/router';
import { LocalStorageService } from '../services/localStorage/localStorage.service';
import { NavigationService } from '../services/navigation/navigation.service';

@Injectable({
    providedIn: 'root',
})
export class NoAuthGuard implements CanActivate {
    constructor(
        @Inject(PLATFORM_ID) private platformId: Object,
        private localStorageService: LocalStorageService,
        private navigationService: NavigationService
    ) {}

    canActivate(): boolean {
        // On server-side, we don't have access to localStorage
        // Returning true avoids premature redirects that cause flashes
        if (isPlatformServer(this.platformId)) {
            return true;
        }

        if (this.localStorageService.isAuthenticated()) {
            this.navigationService.routeToPath('/dashboard');
            return false;
        }
        return true;
    }
}
