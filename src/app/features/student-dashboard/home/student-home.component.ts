import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-student-home',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './student-home.component.html',
    styleUrls: ['./student-home.component.scss']
})
export class StudentHomeComponent {
    stats = {
        activeRegistrations: 3,
        courses: 5,
        pendingApplications: 2,
        notifications: 8
    };

    recentActivities = [
        { title: 'Candidature acceptée - Licence Informatique', date: 'Aujourd\'hui', type: 'success' },
        { title: 'Nouvelle formation disponible - Marketing Digital', date: 'Hier', type: 'info' },
        { title: 'Document manquant - Relevé de notes', date: 'Il y a 2 jours', type: 'warning' }
    ];
}
