import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NavigationService } from '../services/navigation/navigation.service';
import { LocalStorageService } from '../services/localStorage/localStorage.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const navigationService = inject(NavigationService);
    const localStorageService = inject(LocalStorageService);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401 || error.status === 403) {
                // For simplicity in this experimental project, we redirect to login on auth errors
                // A full refresh-token flow can be added here if needed
                localStorageService.clearAll();
                navigationService.routeToPath('/login');
            }
            
            const errorMessage = error.error?.message || 'Something went wrong';
            console.error('API Error:', errorMessage);
            
            return throwError(() => error);
        })
    );
};
