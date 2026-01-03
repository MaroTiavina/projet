import { Routes } from '@angular/router';
import { EstablishmentLayoutComponent } from './layout/establishment-layout.component';
import { DashboardHomeComponent } from './pages/dashboard/dashboard-home.component';

export const ESTABLISHMENT_ROUTES: Routes = [
    {
        path: '',
        component: EstablishmentLayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardHomeComponent }
        ]
    }
];
