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
        this.route.paramMap.subscribe(params => {
            this.currentCategory = params.get('category');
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
            // Minimal mapping for demo purposes
            const categoryMap: any = {
                'universite': 'Université',
                'institut': 'Institut',
                'formation': 'Centre de formation',
                'ecole': 'Ecole'
            };
            const mappedCategory = categoryMap[this.currentCategory.toLowerCase()] || this.currentCategory;

            temp = temp.filter(e => e.category.toLowerCase().includes(mappedCategory.toLowerCase()));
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
