import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Establishment } from '../../../core/models/establishment.model';
import { EstablishmentService } from '../../../core/services/establishment.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-establishment-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './establishment-list.component.html',
    styleUrls: ['./establishment-list.component.scss']
})
export class EstablishmentListComponent implements OnInit {
    establishments: Establishment[] = [];
    filteredEstablishments: Establishment[] = [];
    searchTerm: string = '';
    currentCategory: string | null = null;

    constructor(
        private establishmentService: EstablishmentService,
        private route: ActivatedRoute
    ) { }

    ngOnInit() {
        // Get category from URL path (e.g., /etablissements/universite -> 'universite')
        this.route.url.subscribe(segments => {
            if (segments.length > 1) {
                this.currentCategory = segments[1].path;
            } else {
                this.currentCategory = null;
            }
            console.log('Category from route URL:', this.currentCategory);
            this.loadEstablishments();
        });
    }

    loadEstablishments() {
        this.establishmentService.getEstablishments().subscribe(data => {
            this.establishments = data;
            console.log('Loaded establishments:', data.length);
            this.filterEstablishments();
        });
    }

    filterEstablishments() {
        let temp = this.establishments;

        console.log('Filtering - currentCategory:', this.currentCategory);
        console.log('Filtering - total establishments:', temp.length);

        // Filter by category if present
        if (this.currentCategory) {
            // Handle simplified route params (e.g., 'universite' -> 'Université')
            const categoryMap: { [key: string]: string } = {
                'universite': 'Université',
                'institut': 'Institut',
                'formation': 'Centre de formation',
                'ecole': 'Ecole'
            };

            const mappedCategory = categoryMap[this.currentCategory.toLowerCase()];
            console.log('Mapped category:', mappedCategory);

            if (mappedCategory) {
                temp = temp.filter(e => e.category === mappedCategory);
                console.log('After category filter:', temp.length);
            } else if (this.currentCategory) {
                // If no mapping, try direct match (with null check)
                temp = temp.filter(e => e.category.toLowerCase() === this.currentCategory!.toLowerCase());
                console.log('After direct match filter:', temp.length);
            }
        }

        // Filter by search term
        if (this.searchTerm) {
            const lowerTerm = this.searchTerm.toLowerCase();
            temp = temp.filter(e =>
                e.name.toLowerCase().includes(lowerTerm) ||
                e.description.toLowerCase().includes(lowerTerm)
            );
            console.log('After search filter:', temp.length);
        }

        this.filteredEstablishments = temp;
        console.log('Final filtered count:', this.filteredEstablishments.length);
    }

    onSearch() {
        this.filterEstablishments();
    }
}
