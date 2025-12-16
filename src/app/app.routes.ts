import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { EstablishmentListComponent } from './features/establishments/establishment-list/establishment-list.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'etablissements', component: EstablishmentListComponent },
    { path: 'etablissements/:category', component: EstablishmentListComponent },
    { path: '**', redirectTo: '' }
];
