import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EstablishmentDetail } from '../../../../../core/models/establishment.model';
import { EstablishmentService } from '../../../../../core/services/establishment.service';
import { AuthService } from '../../../../../core/services/auth.service';
import { MapLinkComponent } from '../../../../../shared/components/map-link/map-link.component';
import { Role } from '../../../../../shared/models/role.enum';


@Component({
    selector: 'app-establishment-detail',
    standalone: true,
    imports: [CommonModule, MapLinkComponent],
    templateUrl: './establishment-detail.component.html',
    styleUrls: ['./establishment-detail.component.scss']
})
export class EstablishmentDetailComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    isLoading = true;
    isFavorite = false;
    activeTab: 'presentation' | 'formations' | 'admission' | 'vie-etudiante' | 'contact' = 'presentation';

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
        private router: Router,
        private establishmentService: EstablishmentService,
        private authService: AuthService
    ) { }

    ngOnInit() {
        // Scroll to top on init
        window.scrollTo(0, 0);

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEstablishment(+id);
            this.loadFavoriteStatus(+id);
        } else {
            this.router.navigate(['/etablissements']);
        }
    }

    private loadEstablishment(id: number) {
        this.establishmentService.getEstablishmentById(id).subscribe({
            next: (data: EstablishmentDetail) => {
                this.establishment = data;
                this.isLoading = false;
            },
            error: (err: any) => {
                console.error('Error loading establishment:', err);
                this.router.navigate(['/etablissements']);
            }
        });
    }

    // ===== TABS LOGIC =====
    setActiveTab(tab: 'presentation' | 'formations' | 'admission' | 'vie-etudiante' | 'contact') {
        this.activeTab = tab;
        // Optional: Scroll to top of content
        /*
        const element = document.querySelector('.tab-content');
        element?.scrollIntoView({ behavior: 'smooth' });
        */
    }

    // ===== FAVORITES LOGIC (Public Key) =====
    private loadFavoriteStatus(id: number) {
        const stored = localStorage.getItem('public_favorites');
        if (stored) {
            const favorites = new Set(JSON.parse(stored));
            this.isFavorite = favorites.has(id);
        }
    }

    toggleFavorite() {
        if (!this.establishment) return;

        const stored = localStorage.getItem('public_favorites');
        const favorites = stored ? new Set(JSON.parse(stored)) : new Set<number>();

        if (this.isFavorite) {
            favorites.delete(this.establishment.id);
        } else {
            favorites.add(this.establishment.id);
        }

        localStorage.setItem('public_favorites', JSON.stringify([...favorites]));
        this.isFavorite = !this.isFavorite;
    }

    // ===== ACTION LOGIC =====
    onApply() {
        if (!this.establishment) return;

        const user = this.authService.getCurrentUser();

        // Check if user is logged in as a student
        if (user && user.role === Role.STUDENT) {
            // Navigate to application form
            this.router.navigate(['/student/apply', this.establishment.id]);
        } else {
            // Redirect to login with return URL
            this.router.navigate(['/login'], {
                queryParams: {
                    returnUrl: `/student/apply/${this.establishment.id}`
                }
            });
        }
    }

    goBack() {
        this.router.navigate(['/etablissements']);
    }

    // ===== HELPER METHODS (Replicated from Student) =====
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
                value: this.establishment.stats?.studentsCount ? `${this.establishment.stats.studentsCount.toLocaleString()}+` : '5000+',
                label: 'Étudiants'
            },
            {
                icon: '🏆',
                value: 'TOP 10',
                label: 'Classement'
            },
            {
                icon: '💼',
                value: this.establishment.stats?.successRate ? `${this.establishment.stats.successRate}%` : '94%',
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
            const feeQuestion = this.establishment?.faq?.find(q =>
                q.question.toLowerCase().includes('frais') ||
                q.question.toLowerCase().includes('coût') ||
                q.question.toLowerCase().includes('scolarité')
            );

            if (feeQuestion?.answer) {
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
}
