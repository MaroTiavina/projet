import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        return true;
    }

    // Not logged in, redirect to login
    router.navigate(['/login']);
    return false;
};

export const guestGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        const user = authService.getCurrentUser();
        // Redirect logged-in users to their dashboard
        switch (user?.role) {
            case 'ESTABLISHMENT':
                router.navigate(['/establishment-dashboard']);
                break;
            case 'STUDENT':
                router.navigate(['/student-dashboard']);
                break;
            case 'ADMIN':
                router.navigate(['/admin-dashboard']);
                break;
            default:
                router.navigate(['/']);
        }
        return false;
    }

    return true;
};
