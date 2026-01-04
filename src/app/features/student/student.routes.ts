import { Routes } from '@angular/router';
import { StudentLayoutComponent } from './layout/student-layout.component';
import { StudentHomeComponent } from './pages/dashboard/home/student-home.component';
import { EnrollmentApplicationComponent } from './pages/applications/enrollment-application.component';
import { StudentNewsListComponent } from './pages/dashboard/news/student-news-list.component';
import { StudentEstablishmentListComponent } from './pages/establishments/student-establishment-list.component';
import { StudentEstablishmentDetailComponent } from './pages/establishments/student-establishment-detail.component';
import { ApplicationFormComponent } from './pages/applications/application-form.component';
import { StudentEnrollmentsListComponent } from './pages/applications/student-enrollments-list.component';
import { studentGuard } from '../../core/guards/student.guard';

export const STUDENT_ROUTES: Routes = [
    {
        path: '',
        component: StudentLayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: StudentHomeComponent },
            { path: 'applications', component: StudentEnrollmentsListComponent },
            { path: 'applications/:id', component: EnrollmentApplicationComponent },
            { path: 'apply/:id', component: ApplicationFormComponent, canActivate: [studentGuard] },
            { path: 'news', component: StudentNewsListComponent },
            { path: 'establishments', component: StudentEstablishmentListComponent },
            { path: 'establishments/:id', component: StudentEstablishmentDetailComponent }
        ]
    }
];
