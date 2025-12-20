import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Establishment } from '../../../core/models/establishment.model';
import { EstablishmentService } from '../../../core/services/establishment.service';

@Component({
    selector: 'app-student-establishment-list',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './student-establishment-list.component.html',
    styleUrls: ['./student-establishment-list.component.scss']
})
export class StudentEstablishmentListComponent implements OnInit {
    establishments: Establishment[] = [];
    filteredEstablishments: Establishment[] = [];
    searchTerm: string = '';
    currentCategory: string | null = null;

    constructor(
        private establishmentService: EstablishmentService,
        private route: ActivatedRoute
    ) { }

    ngOnInit() {
        // Get category from URL path (e.g., /student-dashboard/establishments/universite -> 'universite')
        this.route.url.subscribe(segments => {
            if (segments.length > 1) {
                this.currentCategory = segments[1].path;
            } else {
                this.currentCategory = null;
            }
            this.loadEstablishments();
        });
    }

    loadEstablishments() {
        this.establishmentService.getEstablishments().subscribe(data => {
            this.establishments = data;
            this.filterEstablishments();
        });
    }

    filterEstablishments() {
        let temp = this.establishments;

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

            if (mappedCategory) {
                temp = temp.filter(e => e.category === mappedCategory);
            } else if (this.currentCategory) {
                // If no mapping, try direct match
                temp = temp.filter(e => e.category.toLowerCase() === this.currentCategory!.toLowerCase());
            }
        }

        // Filter by search term
        if (this.searchTerm) {
            const lowerTerm = this.searchTerm.toLowerCase();
            temp = temp.filter(e =>
                e.name.toLowerCase().includes(lowerTerm) ||
                e.description.toLowerCase().includes(lowerTerm)
            );
        }

        this.filteredEstablishments = temp;
    }

    onSearch() {
        this.filterEstablishments();
    }
}
