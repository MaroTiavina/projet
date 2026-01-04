import { Component } from '@angular/core';

@Component({
    selector: 'app-dashboard-applications',
    standalone: true,
    template: `<h2>Candidatures</h2><p>Gestion des candidatures (En construction)</p>`
})
export class DashboardApplicationsComponent { }

@Component({
    selector: 'app-dashboard-students',
    standalone: true,
    template: `<h2>Mes Étudiants</h2><p>Liste des étudiants (En construction)</p>`
})
export class DashboardStudentsComponent { }

@Component({
    selector: 'app-dashboard-courses',
    standalone: true,
    template: `<h2>Formations</h2><p>Gestion des formations (En construction)</p>`
})
export class DashboardCoursesComponent { }

@Component({
    selector: 'app-dashboard-settings',
    standalone: true,
    template: `<h2>Paramètres</h2><p>Configuration du compte (En construction)</p>`
})
export class DashboardSettingsComponent { }
