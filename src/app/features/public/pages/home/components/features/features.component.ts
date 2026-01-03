import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-features',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './features.component.html',
    styleUrls: ['./features.component.scss']
})
export class FeaturesComponent {
    features = [
        {
            icon: '📄',
            title: 'Dossier numérique',
            text: 'Centralisez tous vos documents en un seul endroit sécurisé.',
            color: '#3b82f6' // Blue
        },
        {
            icon: '⏱',
            title: 'Suivi en temps réel',
            text: 'Suivez l\'avancement de vos demandes étape par étape.',
            color: '#8b5cf6' // Purple
        },
        {
            icon: '🔒',
            title: 'Données sécurisées',
            text: 'Vos informations personnelles sont protégées et cryptées.',
            color: '#10b981' // Green
        },
        {
            icon: '🏫',
            title: 'Établissements vérifiés',
            text: 'Accédez à un réseau d\'établissements certifiés et reconnus.',
            color: '#f59e0b' // Amber
        }
    ];
}
