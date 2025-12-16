import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-how-it-works',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './how-it-works.component.html',
    styleUrls: ['./how-it-works.component.scss']
})
export class HowItWorksComponent {
    steps = [
        {
            id: 1,
            title: 'Créer un compte',
            description: 'Inscrivez-vous rapidement en tant qu\'étudiant ou établissement.',
            icon: '👤'
        },
        {
            id: 2,
            title: 'Rechercher',
            description: 'Trouvez l\'établissement ou la formation qui correspond à vos rêves.',
            icon: '🔍'
        },
        {
            id: 3,
            title: 'Soumettre',
            description: 'Envoyez votre dossier numérique complet en quelques clics.',
            icon: '📤'
        },
        {
            id: 4,
            title: 'Suivre',
            description: 'Restez informé de l\'état de votre candidature en temps réel.',
            icon: '✅'
        }
    ];
}
