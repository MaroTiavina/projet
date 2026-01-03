import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface EnrollmentItem {
    id: string;
    formation: string;
    establishment: string;
    logo: string;
    date: string;
    dossierId: string;
    status: 'action-requise' | 'en-cours' | 'admis' | 'archive';
    statusLabel: string;
    year: string;
}

interface EnrollmentDetails {
    id: string;
    formation: string;
    establishment: string;
    chronology: ChronologyItem[];
    documents: DocumentItem[];
}

interface ChronologyItem {
    title: string;
    date: string;
    completed: boolean;
    warning?: boolean;
}

interface DocumentItem {
    name: string;
    size: string;
    status: 'completed' | 'missing' | 'required';
}

@Component({
    selector: 'app-student-enrollments-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './student-enrollments-list.component.html',
    styleUrls: ['./student-enrollments-list.component.scss']
})
export class StudentEnrollmentsListComponent implements OnInit {
    searchQuery: string = '';
    statusFilter: string = '';
    yearFilter: string = '';
    establishmentFilter: string = '';

    showActionAlert: boolean = true;
    selectedEnrollment: EnrollmentDetails | null = null;
    showDetailsPanel: boolean = false;

    enrollments: EnrollmentItem[] = [
        {
            id: '1',
            formation: 'Master Design UX/UI',
            establishment: 'École Supérieure d\'Art',
            logo: '🎨',
            date: '12 Sept. 2023',
            dossierId: '#402',
            status: 'action-requise',
            statusLabel: 'Action Requise',
            year: '2023'
        },
        {
            id: '2',
            formation: 'Licence Informatique',
            establishment: 'Université Paris-Saclay',
            logo: '💻',
            date: '24 Août 2023',
            dossierId: '#389',
            status: 'en-cours',
            statusLabel: 'En cours d\'examen',
            year: '2023'
        },
        {
            id: '3',
            formation: 'Bachelor Marketing Digital',
            establishment: 'Institut Commercial',
            logo: '📊',
            date: '10 Juin 2023',
            dossierId: '#104',
            status: 'admis',
            statusLabel: 'Admis définitivement',
            year: '2023'
        },
        {
            id: '4',
            formation: 'BTS Communication',
            establishment: 'Lycée Jean Mermoz',
            logo: '📢',
            date: '2022',
            dossierId: '#089',
            status: 'archive',
            statusLabel: 'Archivé',
            year: '2022'
        }
    ];

    enrollmentDetails: { [key: string]: EnrollmentDetails } = {
        '1': {
            id: '#402',
            formation: 'Master Design UX/UI',
            establishment: 'École Supérieure d\'Art',
            chronology: [
                { title: 'Dossier créé', date: '12 Sept. 2023, 10:30', completed: true },
                { title: 'Paiement frais dossier', date: '12 Sept. 2023, 10:45', completed: true },
                { title: 'Vérification pièces', date: 'Document manquant', completed: false, warning: true },
                { title: 'Validation finale', date: '', completed: false }
            ],
            documents: [
                { name: 'CV.pdf', size: '1.2 MB', status: 'completed' },
                { name: 'ID_Card.jpg', size: '2.4 MB', status: 'completed' },
                { name: 'Relevé de notes', size: '', status: 'required' }
            ]
        },
        '2': {
            id: '#389',
            formation: 'Licence Informatique',
            establishment: 'Université Paris-Saclay',
            chronology: [
                { title: 'Dossier créé', date: '24 Août 2023, 14:20', completed: true },
                { title: 'Paiement frais dossier', date: '24 Août 2023, 15:10', completed: true },
                { title: 'Vérification pièces', date: '25 Août 2023, 09:00', completed: true },
                { title: 'Validation finale', date: 'En attente', completed: false }
            ],
            documents: [
                { name: 'CV.pdf', size: '1.5 MB', status: 'completed' },
                { name: 'Diplôme_Bac.pdf', size: '3.1 MB', status: 'completed' },
                { name: 'Photo_Identite.jpg', size: '0.8 MB', status: 'completed' }
            ]
        },
        '3': {
            id: '#104',
            formation: 'Bachelor Marketing Digital',
            establishment: 'Institut Commercial',
            chronology: [
                { title: 'Dossier créé', date: '10 Juin 2023, 11:00', completed: true },
                { title: 'Paiement frais dossier', date: '10 Juin 2023, 11:30', completed: true },
                { title: 'Vérification pièces', date: '12 Juin 2023, 10:00', completed: true },
                { title: 'Validation finale', date: '15 Juin 2023, 16:00', completed: true }
            ],
            documents: [
                { name: 'CV.pdf', size: '1.8 MB', status: 'completed' },
                { name: 'Lettre_Motivation.pdf', size: '0.5 MB', status: 'completed' },
                { name: 'Bulletin_Notes.pdf', size: '2.2 MB', status: 'completed' }
            ]
        },
        '4': {
            id: '#089',
            formation: 'BTS Communication',
            establishment: 'Lycée Jean Mermoz',
            chronology: [
                { title: 'Dossier créé', date: '15 Mai 2022, 09:00', completed: true },
                { title: 'Paiement frais dossier', date: '15 Mai 2022, 09:30', completed: true },
                { title: 'Vérification pièces', date: '18 Mai 2022, 14:00', completed: true },
                { title: 'Validation finale', date: '20 Mai 2022, 10:00', completed: true }
            ],
            documents: [
                { name: 'Dossier_Complet.pdf', size: '4.5 MB', status: 'completed' }
            ]
        }
    };

    ngOnInit() {
        // Component initialization
    }

    get filteredEnrollments(): EnrollmentItem[] {
        return this.enrollments.filter(enrollment => {
            const matchesSearch = !this.searchQuery ||
                enrollment.formation.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                enrollment.establishment.toLowerCase().includes(this.searchQuery.toLowerCase());

            const matchesStatus = !this.statusFilter || enrollment.status === this.statusFilter;
            const matchesYear = !this.yearFilter || enrollment.year === this.yearFilter;
            const matchesEstablishment = !this.establishmentFilter ||
                enrollment.establishment.toLowerCase().includes(this.establishmentFilter.toLowerCase());

            return matchesSearch && matchesStatus && matchesYear && matchesEstablishment;
        });
    }

    getUniqueYears(): string[] {
        const years = this.enrollments.map(e => e.year);
        return [...new Set(years)].sort((a, b) => parseInt(b) - parseInt(a));
    }

    dismissAlert() {
        this.showActionAlert = false;
    }

    viewDetails(enrollment: EnrollmentItem) {
        const details = this.enrollmentDetails[enrollment.id];
        if (details) {
            this.selectedEnrollment = details;
            this.showDetailsPanel = true;
        }
    }

    closeDetailsPanel() {
        this.showDetailsPanel = false;
        setTimeout(() => {
            this.selectedEnrollment = null;
        }, 300);
    }

    addDocument() {
        console.log('Add document clicked');
        // Implement document upload logic
    }

    viewDocument(doc: DocumentItem) {
        console.log('View document:', doc.name);
        // Implement document view logic
    }

    uploadDocument(doc: DocumentItem) {
        console.log('Upload document:', doc.name);
        // Implement document upload logic
    }

    contactService() {
        console.log('Contact service clicked');
        // Implement contact functionality
    }

    getDocumentProgress(): number {
        if (!this.selectedEnrollment) return 0;
        const completed = this.selectedEnrollment.documents.filter(d => d.status === 'completed').length;
        const total = this.selectedEnrollment.documents.length;
        return Math.round((completed / total) * 100);
    }
}
