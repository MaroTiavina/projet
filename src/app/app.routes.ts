import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { Role } from './shared/models/role.enum';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./features/public/public.routes').then(m => m.PUBLIC_ROUTES)
    },
    {
        path: 'student-dashboard', // Keeping alias if needed, or redirect
        redirectTo: 'student/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'student',
        canActivate: [authGuard, roleGuard],
        data: { roles: [Role.STUDENT] },
        loadChildren: () => import('./features/student/student.routes').then(m => m.STUDENT_ROUTES)
    },
    {
        path: 'establishment-dashboard',
        redirectTo: 'establishment/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'establishment',
        canActivate: [authGuard, roleGuard],
        data: { roles: [Role.ESTABLISHMENT] },
        loadChildren: () => import('./features/establishment/establishment.routes').then(m => m.ESTABLISHMENT_ROUTES)
    },
    {
        path: 'admin-dashboard',
        redirectTo: 'admin/dashboard',
        pathMatch: 'full'
    },
    {
        path: 'admin',
        canActivate: [authGuard, roleGuard],
        data: { roles: [Role.ADMIN] },
        loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
