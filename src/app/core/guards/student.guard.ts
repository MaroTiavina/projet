import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../../shared/models/role.enum';

export const studentGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const user = authService.getCurrentUser();

    if (user && user.role === Role.STUDENT) {
        return true;
    }

    // Store the attempted URL for redirecting after login
    router.navigate(['/login'], {
        queryParams: { returnUrl: state.url }
    });
    return false;
};
