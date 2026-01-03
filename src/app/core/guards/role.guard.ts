import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../../shared/models/role.enum';

export const roleGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.getCurrentUser();

    const expectedRoles: Role[] = route.data['roles'];

    if (user && expectedRoles && expectedRoles.includes(user.role)) {
        return true;
    }

    // Unauthorized access
    router.navigate(['/']); // Redirect to home or unauthorized page
    return false;
};
