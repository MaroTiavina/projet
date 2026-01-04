import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layout/public-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { EstablishmentListComponent } from './pages/establishments/establishment-list/establishment-list.component';
import { EstablishmentDetailComponent } from './pages/establishments/establishment-detail/establishment-detail.component';
import { NewsListComponent } from './pages/news/news-list/news-list.component';
import { OrientationComponent } from './pages/orientation/orientation.component';
import { SupportComponent } from './pages/support/support.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterStudentComponent } from './pages/auth/register-student/register-student.component';
import { RegisterEstablishmentComponent } from './pages/auth/register-establishment/register-establishment.component';
import { guestGuard } from '../../core/guards/auth.guard';

export const PUBLIC_ROUTES: Routes = [
    {
        path: '',
        component: PublicLayoutComponent,
        children: [
            { path: '', component: HomeComponent },
            { path: 'welcome', component: WelcomeComponent },

            { path: 'etablissements/:id', component: EstablishmentDetailComponent },
            { path: 'news', component: NewsListComponent },
            { path: 'orientation', component: OrientationComponent },
            { path: 'support', component: SupportComponent },
            {
                path: 'login',
                component: LoginComponent,
                canActivate: [guestGuard]
            },
            {
                path: 'register-student',
                component: RegisterStudentComponent,
                canActivate: [guestGuard]
            },
            {
                path: 'register-establishment',
                component: RegisterEstablishmentComponent,
                canActivate: [guestGuard]
            }
        ]
    }
];
