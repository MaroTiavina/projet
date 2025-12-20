import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-admin-home',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-home.component.html',
    styleUrls: ['./admin-home.component.scss']
})
export class AdminHomeComponent {
    stats = {
        totalUsers: 1580,
        totalEstablishments: 45,
        totalRegistrations: 3240,
        activeApplications: 156
    };

    recentActivities = [
        { title: 'Nouvel établissement créé - Institut ISPM', date: 'Il y a 5 min', type: 'success' },
        { title: '15 nouvelles inscriptions traitées', date: 'Il y a 1h', type: 'info' },
        { title: 'Mise à jour système effectuée', date: 'Il y a 3h', type: 'info' }
    ];

    pendingActions = [
        { title: 'Valider 8 établissements en attente', count: 8, type: 'warning' },
        { title: 'Modérer 3 signalements', count: 3, type: 'error' },
        { title: 'Approuver 12 demandes de modification', count: 12, type: 'info' }
    ];
}
