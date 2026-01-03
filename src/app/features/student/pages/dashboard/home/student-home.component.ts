import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';
import { User } from '../../../../../shared/models/user.model';

interface EnrollmentStatus {
    establishment: string;
    program: string;
    status: 'en-attente' | 'incomplet' | 'admis';
    lastUpdate: string;
}

interface Deadline {
    day: string;
    month: string;
    title: string;
    description: string;
}

interface Document {
    name: string;
    status: 'completed' | 'missing';
}

interface Activity {
    text: string;
    time: string;
}

@Component({
    selector: 'app-student-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './student-home.component.html',
    styleUrls: ['./student-home.component.scss']
})
export class StudentHomeComponent implements OnInit {
    user: User | null = null;
    userProgram: string = 'Étudiant en Master 1 - Informatique & Data Science';
    userUniversity: string = 'Université de Paris';
    currentSemester: number = 2;
    nextDeadline: string = '15 Oct.';

    stats = {
        activeEnrollments: 2,
        incompleteDossiers: 1,
        notifications: 5,
        nextDeadlineDate: '15 Oct.'
    };

    activeEnrollments: EnrollmentStatus[] = [
        {
            establishment: 'Sorbonne Université',
            program: 'Master Data Science',
            status: 'en-attente',
            lastUpdate: 'Hier'
        },
        {
            establishment: 'Polytechnique',
            program: 'Master IA & Robotique',
            status: 'incomplet',
            lastUpdate: 'Il y a 2 jours'
        },
        {
            establishment: 'Télécom Paris',
            program: 'Ingénierie Logicielle',
            status: 'admis',
            lastUpdate: '10 Oct.'
        }
    ];

    upcomingDeadlines: Deadline[] = [
        {
            day: '15',
            month: 'OCT',
            title: 'Date limite Bourse',
            description: 'CROUS - Dossier social étudiant'
        },
        {
            day: '22',
            month: 'OCT',
            title: 'Entretien Master IA',
            description: 'Visioconférence - 14:00'
        },
        {
            day: '01',
            month: 'NOV',
            title: 'Paiement Frais',
            description: '2ème versement scolaire'
        }
    ];

    documents: Document[] = [
        { name: 'Carte d\'identité', status: 'completed' },
        { name: 'Relevés de notes', status: 'completed' },
        { name: 'Attestation CVEC (Manquant)', status: 'missing' }
    ];

    documentProgress: number = 67;

    recentActivities: Activity[] = [
        {
            text: 'Votre dossier pour Master IA a été mis à jour.',
            time: 'Il y a 2 heures'
        },
        {
            text: 'Nouveau message du secrétariat.',
            time: 'Hier à 14:30'
        },
        {
            text: 'Connexion détectée depuis un nouvel appareil.',
            time: '10 Oct.'
        }
    ];

    constructor(private authService: AuthService) { }

    ngOnInit() {
        this.user = this.authService.getCurrentUser();
        this.calculateDocumentProgress();
    }

    getStatusLabel(status: string): string {
        const labels: { [key: string]: string } = {
            'en-attente': 'En attente',
            'incomplet': 'Incomplet',
            'admis': 'Admis'
        };
        return labels[status] || status;
    }

    private calculateDocumentProgress() {
        const completedDocs = this.documents.filter(doc => doc.status === 'completed').length;
        this.documentProgress = Math.round((completedDocs / this.documents.length) * 100);
    }
}
