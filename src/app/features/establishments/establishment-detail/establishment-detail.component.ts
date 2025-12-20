import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EstablishmentDetail } from '../../../core/models/establishment.model';
import { MOCK_ESTABLISHMENTS } from './establishment-detail.data';
import { MapLinkComponent } from '../../../shared/components/map-link/map-link.component';

@Component({
    selector: 'app-establishment-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, MapLinkComponent],
    templateUrl: './establishment-detail.component.html',
    styleUrls: ['./establishment-detail.component.scss']
})
export class EstablishmentDetailComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    isLoading = true;

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEstablishment(+id);
        }
    }

    private loadEstablishment(id: number) {
        // Use mock data from separate file
        const found = MOCK_ESTABLISHMENTS.find(e => e.id === id);
        if (found) {
            this.establishment = found;
            this.isLoading = false;
        } else {
            this.router.navigate(['/etablissements']);
        }
    }

    scrollToSection(sectionId: string) {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
