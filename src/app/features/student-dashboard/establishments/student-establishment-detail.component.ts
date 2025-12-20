import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EstablishmentDetail } from '../../../core/models/establishment.model';
import { MOCK_ESTABLISHMENTS } from '../../establishments/establishment-detail/establishment-detail.data';
import { EnrollmentService, Enrollment } from '../../../core/services/enrollment.service';
import { MapLinkComponent } from '../../../shared/components/map-link/map-link.component';

@Component({
    selector: 'app-student-establishment-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, MapLinkComponent],
    templateUrl: './student-establishment-detail.component.html',
    styleUrls: ['./student-establishment-detail.component.scss']
})
export class StudentEstablishmentDetailComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    isLoading = true;
    enrollmentStatus: Enrollment | null = null;
    isEnrolling = false;
    enrollmentSuccess = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private enrollmentService: EnrollmentService
    ) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEstablishment(+id);
            this.checkEnrollmentStatus(+id);
        }
    }

    private loadEstablishment(id: number) {
        // Use mock data from public component
        const found = MOCK_ESTABLISHMENTS.find(e => e.id === id);
        if (found) {
            this.establishment = found;
            this.isLoading = false;
        } else {
            this.router.navigate(['/student-dashboard/establishments']);
        }
    }

    private checkEnrollmentStatus(establishmentId: number) {
        this.enrollmentService.getEnrollmentStatus(establishmentId).subscribe(
            enrollment => {
                this.enrollmentStatus = enrollment;
            }
        );
    }

    enrollInEstablishment() {
        if (!this.establishment) {
            return;
        }

        // Navigate to the enrollment application form
        this.router.navigate([
            '/student-dashboard/establishments',
            this.establishment.id,
            'apply'
        ]);
    }

    getEnrollmentButtonText(): string {
        if (this.enrollmentStatus) {
            switch (this.enrollmentStatus.status) {
                case 'pending':
                    return 'Demande en cours d\'examen';
                case 'approved':
                    return 'Inscription approuvée';
                case 'rejected':
                    return 'Demande rejetée';
                default:
                    return 'S\'inscrire à cet établissement';
            }
        }
        return 'S\'inscrire à cet établissement';
    }

    isEnrollmentDisabled(): boolean {
        return !!this.enrollmentStatus;
    }

    scrollToSection(sectionId: string) {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
