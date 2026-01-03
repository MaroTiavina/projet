
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EstablishmentDetail } from '../../../../core/models/establishment.model';
import { ESTABLISHMENTS_DATA } from '../../../public/pages/establishments/establishment-detail/establishment-detail.data';
import { MapLinkComponent } from '../../../../shared/components/map-link/map-link.component';

type TabType = 'presentation' | 'formations' | 'admission' | 'vie-etudiante' | 'contact';

@Component({
    selector: 'app-student-establishment-detail',
    standalone: true,
    imports: [CommonModule, MapLinkComponent],
    templateUrl: './student-establishment-detail.component.html',
    styleUrls: ['./student-establishment-detail.component.scss']
})
export class StudentEstablishmentDetailComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    isLoading = true;
    isFavorite = false;
    activeTab: TabType = 'presentation';

    // Campus services images
    campusServices = [
        {
            title: 'Bibliothèque Connectée',
            image: 'assets/images/library.jpg',
            description: 'Espace moderne avec ressources numériques'
        },
        {
            title: 'Cantine & Détente',
            image: 'assets/images/cafeteria.jpg',
            description: 'Restaurant universitaire et zones de repos'
        },
        {
            title: 'Complexe Sportif',
            image: 'assets/images/sports.jpg',
            description: 'Installations sportives complètes'
        }
    ];

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEstablishment(+id);
            this.loadFavoriteStatus(+id);
        }
    }

    private loadEstablishment(id: number) {
        const found = ESTABLISHMENTS_DATA.find(e => e.id === id);
        if (found) {
            this.establishment = found;
            this.isLoading = false;
        } else {
            this.router.navigate(['/student/establishments']);
        }
    }

    private loadFavoriteStatus(id: number) {
        const stored = localStorage.getItem('student_favorites');
        if (stored) {
            const favorites = new Set(JSON.parse(stored));
            this.isFavorite = favorites.has(id);
        }
    }

    toggleFavorite() {
        if (!this.establishment) return;

        const stored = localStorage.getItem('student_favorites');
        const favorites = stored ? new Set(JSON.parse(stored)) : new Set();

        if (this.isFavorite) {
            favorites.delete(this.establishment.id);
        } else {
            favorites.add(this.establishment.id);
        }

        localStorage.setItem('student_favorites', JSON.stringify([...favorites]));
        this.isFavorite = !this.isFavorite;
    }

    setActiveTab(tab: TabType) {
        this.activeTab = tab;
        // Scroll to top of content
        const element = document.querySelector('.tab-content');
        element?.scrollIntoView({ behavior: 'smooth' });
    }

    enrollNow() {
        if (!this.establishment) return;
        this.router.navigate(['/student/apply', this.establishment.id]);
    }

    getStatistics() {
        if (!this.establishment) return [];

        return [
            {
                icon: '📅',
                value: this.establishment.foundedYear?.toString() || '1995',
                label: 'Fondation'
            },
            {
                icon: '👥',
                value: this.establishment.stats?.studentsCount ? `${this.establishment.stats.studentsCount.toLocaleString()} +` : '5000+',
                label: 'Étudiants'
            },
            {
                icon: '🏆',
                value: 'TOP 10',
                label: 'Classement'
            },
            {
                icon: '💼',
                value: this.establishment.stats?.successRate ? `${this.establishment.stats.successRate}% ` : '94%',
                label: 'Taux de réussite'
            }
        ];
    }

    getRating(): number {
        return this.establishment?.rating || 4.5;
    }

    getReviewCount(): number {
        return this.establishment?.reviewCount || 210;
    }

    getStarArray(rating: number): boolean[] {
        const stars: boolean[] = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(i <= Math.floor(rating));
        }
        return stars;
    }

    getAnnualFees(): string {
        // Try to extract fees from FAQ or use default based on type
        if (this.establishment?.type === 'Public') {
            return '50 000 - 150 000 Ar';
        } else if (this.establishment?.type === 'Privé') {
            // Extract from FAQ if available
            const feeQuestion = this.establishment?.faq?.find(q =>
                q.question.toLowerCase().includes('frais') ||
                q.question.toLowerCase().includes('coût') ||
                q.question.toLowerCase().includes('scolarité')
            );

            if (feeQuestion?.answer) {
                // Try to find amount in answer
                const match = feeQuestion.answer.match(/(\d[\d\s,.']+)\s*(Ar|ariary)/i);
                if (match) {
                    return match[0];
                }
            }

            return '1 500 000 - 2 500 000 Ar';
        }
        return '500 000 Ar';
    }

    getAdmissionConditions(): string[] {
        return this.establishment?.admissionRequirements.criteria || [];
    }

    getRequiredDocuments(): string[] {
        return this.establishment?.admissionRequirements.requiredDocuments || [];
    }

    goBack() {
        this.router.navigate(['/student/establishments']);
    }
}
