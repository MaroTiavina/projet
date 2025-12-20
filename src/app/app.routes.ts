import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { EstablishmentListComponent } from './features/establishments/establishment-list/establishment-list.component';
import { EstablishmentDetailComponent } from './features/establishments/establishment-detail/establishment-detail.component';
import { NewsListComponent } from './features/news/news-list/news-list.component';
import { OrientationComponent } from './features/orientation/orientation.component';
import { SupportComponent } from './features/support/support.component';
import { RegisterEstablishmentComponent } from './features/auth/register-establishment/register-establishment.component';
import { RegisterStudentComponent } from './features/auth/register-student/register-student.component';
import { PublicLayoutComponent } from './layout/public-layout.component';
import { LoginComponent } from './features/auth/login/login.component';
import { EstablishmentLayoutComponent } from './features/establishment-dashboard/layout/establishment-layout.component';
import { DashboardHomeComponent } from './features/establishment-dashboard/home/dashboard-home.component';

import { DashboardApplicationsComponent, DashboardCoursesComponent, DashboardSettingsComponent, DashboardStudentsComponent } from './features/establishment-dashboard/placeholders';
import { StudentLayoutComponent } from './features/student-dashboard/layout/student-layout.component';
import { StudentHomeComponent } from './features/student-dashboard/home/student-home.component';
import { StudentCoursesComponent, StudentProfileComponent, StudentRegistrationsComponent } from './features/student-dashboard/student-placeholders';
import { StudentEstablishmentListComponent } from './features/student-dashboard/establishments/student-establishment-list.component';
import { StudentEstablishmentDetailComponent } from './features/student-dashboard/establishments/student-establishment-detail.component';
import { EnrollmentApplicationComponent } from './features/student-dashboard/establishments/enrollment-application.component';
import { StudentNewsListComponent } from './features/student-dashboard/news/student-news-list.component';
import { AdminLayoutComponent } from './features/admin-dashboard/layout/admin-layout.component';
import { AdminHomeComponent } from './features/admin-dashboard/home/admin-home.component';
import { AdminEstablishmentsComponent, AdminSettingsComponent, AdminStatisticsComponent, AdminUsersComponent } from './features/admin-dashboard/admin-placeholders';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    // PUBLIC ROUTES (Navbar + Footer)
    // GuestGuard prevents logged-in users from accessing these pages
    {
        path: '',
        component: PublicLayoutComponent,
        canActivate: [guestGuard],
        children: [
            { path: '', component: HomeComponent },
            { path: 'login', component: LoginComponent },
            { path: 'actualite', component: NewsListComponent },
            { path: 'orientation', component: OrientationComponent },
            { path: 'support', component: SupportComponent },
            { path: 'register/etablissement', component: RegisterEstablishmentComponent },
            { path: 'register/etudiant', component: RegisterStudentComponent },
            { path: 'etablissements', component: EstablishmentListComponent },
            { path: 'etablissements/universite', component: EstablishmentListComponent },
            { path: 'etablissements/institut', component: EstablishmentListComponent },
            { path: 'etablissements/formation', component: EstablishmentListComponent },
            { path: 'etablissements/ecole', component: EstablishmentListComponent },
            { path: 'etablissements/:id', component: EstablishmentDetailComponent },
        ]
    },

    // ESTABLISHMENT DASHBOARD (Sidebar - Protected)
    // AuthGuard ensures only logged-in users access this
    {
        path: 'establishment-dashboard',
        component: EstablishmentLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: '', component: DashboardHomeComponent },
            { path: 'applications', component: DashboardApplicationsComponent },
            { path: 'students', component: DashboardStudentsComponent },
            { path: 'courses', component: DashboardCoursesComponent },
            { path: 'settings', component: DashboardSettingsComponent },
        ]
    },

    // STUDENT DASHBOARD (Protected)
    {
        path: 'student-dashboard',
        component: StudentLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: '', component: StudentHomeComponent },
            { path: 'registrations', component: StudentRegistrationsComponent },
            { path: 'courses', component: StudentCoursesComponent },
            { path: 'establishments', component: StudentEstablishmentListComponent },
            { path: 'establishments/universite', component: StudentEstablishmentListComponent },
            { path: 'establishments/institut', component: StudentEstablishmentListComponent },
            { path: 'establishments/formation', component: StudentEstablishmentListComponent },
            { path: 'establishments/ecole', component: StudentEstablishmentListComponent },
            { path: 'establishments/:id/apply', component: EnrollmentApplicationComponent },
            { path: 'establishments/:id', component: StudentEstablishmentDetailComponent },
            { path: 'profile', component: StudentProfileComponent },
            { path: 'news', component: StudentNewsListComponent },
        ]
    },

    // ADMIN DASHBOARD (Protected)
    {
        path: 'admin-dashboard',
        component: AdminLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: '', component: AdminHomeComponent },
            { path: 'users', component: AdminUsersComponent },
            { path: 'establishments', component: AdminEstablishmentsComponent },
            { path: 'statistics', component: AdminStatisticsComponent },
            { path: 'settings', component: AdminSettingsComponent },
        ]
    },

    { path: '**', redirectTo: '' }
];
