import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Establishment } from '../../../../core/models/establishment.model';
import { EstablishmentService } from '../../../../core/services/establishment.service';

interface FilterOption {
    label: string;
    value: string;
    checked: boolean;
}

interface FilterSection {
    title: string;
    key: string;
    collapsed: boolean;
    options: FilterOption[];
}

type ViewMode = 'grid' | 'list';
type SortOption = 'relevance' | 'rating' | 'name' | 'recent';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
    // Data
    establishments: Establishment[] = [];
    filteredEstablishments: Establishment[] = [];
    favoriteIds: Set<number> = new Set();
    compareIds: Set<number> = new Set();

    // Search
    searchTerm: string = '';
    locationTerm: string = '';

    // Quick filters
    quickFilters: string[] = ['Populaire', 'Technique', 'Commerce', 'Alternance', 'Informatique'];
    activeQuickFilter: string = '';

    // View and sorting
    viewMode: ViewMode = 'grid';
    sortBy: SortOption = 'relevance';

    // Filters
    showFiltersSidebar: boolean = true;
    filterSections: FilterSection[] = [
        {
            title: 'Niveau d\'enseignement',
            key: 'level',
            collapsed: false,
            options: [
                { label: 'Bac +1 / +2 (BTS, DUT)', value: 'bac+1-2', checked: false },
                { label: 'Licence / Bachelor (Bac +3)', value: 'bac+3', checked: false },
                { label: 'Master / MBA (Bac +4/5)', value: 'bac+4-5', checked: false },
                { label: 'Doctorat (Bac +8)', value: 'bac+8', checked: false }
            ]
        },
        {
            title: 'Type d\'établissement',
            key: 'type',
            collapsed: false,
            options: [
                { label: 'Privé', value: 'prive', checked: false },
                { label: 'Public', value: 'public', checked: false },
                { label: 'Ouvert', value: 'ouvert', checked: false },
                { label: 'Fermé', value: 'ferme', checked: false }
            ]
        },
        {
            title: 'Filière',
            key: 'field',
            collapsed: true,
            options: [
                { label: 'Web Design, UX/UI', value: 'design', checked: false },
                { label: 'Marketing Digital', value: 'marketing', checked: false },
                { label: 'Commerce, Management', value: 'commerce', checked: false },
                { label: 'Finance', value: 'finance', checked: false },
                { label: 'Sciences', value: 'sciences', checked: false },
                { label: 'Santé', value: 'sante', checked: false },
                { label: 'Lettres, Langues', value: 'lettres', checked: false },
                { label: 'Histoire', value: 'histoire', checked: false }
            ]
        },
        {
            title: 'Statut d\'inscription',
            key: 'status',
            collapsed: true,
            options: [
                { label: 'Tout', value: 'all', checked: true },
                { label: 'Ouvert aux inscriptions', value: 'open', checked: false }
            ]
        }
    ];

    // Pagination
    currentPage: number = 1;
    itemsPerPage: number = 6;
    totalPages: number = 1;

    constructor(
        private establishmentService: EstablishmentService,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadEstablishments();
        this.loadFavorites();

        // Check query params for search
        this.route.queryParams.subscribe(params => {
            if (params['search']) this.searchTerm = params['search'];
            if (params['location']) this.locationTerm = params['location'];
            if (params['category']) this.activeQuickFilter = params['category']; // map category to filter if needed

            if (this.searchTerm || this.locationTerm || this.activeQuickFilter) {
                this.applyFilters();
            }
        });
    }

    loadEstablishments() {
        this.establishmentService.getEstablishments().subscribe(data => {
            this.establishments = data;
            this.applyFilters();
        });
    }

    loadFavorites() {
        // Load from localStorage or service
        const stored = localStorage.getItem('public_favorites');
        if (stored) {
            this.favoriteIds = new Set(JSON.parse(stored));
        }
    }

    saveFavorites() {
        localStorage.setItem('public_favorites', JSON.stringify([...this.favoriteIds]));
    }

    // Search
    onSearch() {
        this.currentPage = 1;
        this.applyFilters();
    }

    applyQuickFilter(filter: string) {
        this.activeQuickFilter = this.activeQuickFilter === filter ? '' : filter;
        this.currentPage = 1;
        this.applyFilters();
    }

    // Filters
    toggleFilterSection(section: FilterSection) {
        section.collapsed = !section.collapsed;
    }

    onFilterChange() {
        this.currentPage = 1;
        this.applyFilters();
    }

    clearFilter(sectionKey: string, optionValue: string) {
        const section = this.filterSections.find(s => s.key === sectionKey);
        if (section) {
            const option = section.options.find(o => o.value === optionValue);
            if (option) {
                option.checked = false;
                this.onFilterChange();
            }
        }
    }

    clearAllFilters() {
        this.filterSections.forEach(section => {
            section.options.forEach(option => {
                option.checked = option.value === 'all';
            });
        });
        this.activeQuickFilter = '';
        this.searchTerm = '';
        this.locationTerm = '';
        this.onFilterChange();
    }

    get activeFilters(): { section: string; option: FilterOption }[] {
        const filters: { section: string; option: FilterOption }[] = [];
        this.filterSections.forEach(section => {
            section.options.forEach(option => {
                if (option.checked && option.value !== 'all') {
                    filters.push({ section: section.key, option });
                }
            });
        });
        return filters;
    }

    applyFilters() {
        let results = [...this.establishments];

        // Search term
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            results = results.filter(e =>
                e.name.toLowerCase().includes(term) ||
                e.description.toLowerCase().includes(term) ||
                e.category.toLowerCase().includes(term)
            );
        }

        // Location term
        if (this.locationTerm) {
            const term = this.locationTerm.toLowerCase();
            results = results.filter(e =>
                e.address?.toLowerCase().includes(term) ||
                e.city?.toLowerCase().includes(term)
            );
        }

        // Quick filter
        if (this.activeQuickFilter) {
            const filter = this.activeQuickFilter.toLowerCase();
            results = results.filter(e =>
                e.category.toLowerCase().includes(filter) ||
                e.description.toLowerCase().includes(filter)
            );
        }

        // Apply section filters
        this.filterSections.forEach(section => {
            const checkedOptions = section.options.filter(o => o.checked && o.value !== 'all');
            if (checkedOptions.length > 0) {
                // Simple logical filtering
                if (section.key === 'type') {
                    const values = checkedOptions.map(o => o.value); // 'prive', 'public'
                    // Map values to display text roughly
                    // Use includes for flexibility
                    const typesToMatch = values.map(v => v === 'prive' ? 'Privé' : 'Public');
                    results = results.filter(e => typesToMatch.some(t => e.type?.includes(t)));
                }
                // Add more detailed filtering if needed
            }
        });

        // Sorting
        this.sortEstablishments(results);

        this.filteredEstablishments = results;
        this.totalPages = Math.ceil(results.length / this.itemsPerPage);
    }

    sortEstablishments(establishments: Establishment[]) {
        switch (this.sortBy) {
            case 'name':
                establishments.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'rating':
                // If you have ratings in your model
                break;
            case 'recent':
                // If you have creation dates
                break;
            case 'relevance':
            default:
                // Keep current order
                break;
        }
    }

    // View and sorting
    setViewMode(mode: ViewMode) {
        this.viewMode = mode;
    }

    setSortBy(sort: SortOption) {
        this.sortBy = sort;
        this.applyFilters();
    }

    toggleFiltersSidebar() {
        this.showFiltersSidebar = !this.showFiltersSidebar;
    }

    // Pagination
    get paginatedEstablishments(): Establishment[] {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredEstablishments.slice(start, end);
    }

    get pageNumbers(): number[] {
        return Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }

    goToPage(page: number) {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    previousPage() {
        if (this.currentPage > 1) {
            this.goToPage(this.currentPage - 1);
        }
    }

    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.goToPage(this.currentPage + 1);
        }
    }

    // Favorites
    toggleFavorite(id: number, event: Event) {
        event.stopPropagation();
        if (this.favoriteIds.has(id)) {
            this.favoriteIds.delete(id);
        } else {
            this.favoriteIds.add(id);
        }
        this.saveFavorites();
    }

    isFavorite(id: number): boolean {
        return this.favoriteIds.has(id);
    }

    // Compare
    toggleCompare(id: number, event: Event) {
        event.stopPropagation();
        if (this.compareIds.has(id)) {
            this.compareIds.delete(id);
        } else {
            if (this.compareIds.size >= 3) {
                alert('Vous pouvez comparer jusqu\'à 3 établissements');
                return;
            }
            this.compareIds.add(id);
        }
    }

    isInCompare(id: number): boolean {
        return this.compareIds.has(id);
    }

    clearComparisons() {
        this.compareIds.clear();
    }

    viewComparison() {
        if (this.compareIds.size > 0) {
            console.log('Compare establishments:', [...this.compareIds]);
            // Navigate to comparison page or show modal
        }
    }

    // Navigation
    viewDetails(id: number) {
        this.router.navigate(['/etablissements', id]);
    }

    // Helper methods
    getEstablishmentBadge(establishment: Establishment): string {
        return establishment.type || 'Privé';
    }

    getEstablishmentStatus(establishment: Establishment): string {
        return 'Ouvert'; // Mock
    }

    getEstablishmentRating(establishment: Establishment): number {
        return establishment.rating || 0;
    }

    getStarArray(rating: number): boolean[] {
        const stars: boolean[] = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(i <= Math.floor(rating));
        }
        return stars;
    }
}
