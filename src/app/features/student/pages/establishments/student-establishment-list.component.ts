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
    selector: 'app-student-establishment-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './student-establishment-list.component.html',
    styleUrls: ['./student-establishment-list.component.scss']
})
export class StudentEstablishmentListComponent implements OnInit {
    // Data
    establishments: Establishment[] = [];
    filteredEstablishments: Establishment[] = [];
    favoriteIds: Set<number> = new Set();
    compareIds: Set<number> = new Set();

    // Search
    searchTerm: string = '';
    locationTerm: string = '';

    // Quick filters
    quickFilters: string[] = ['Ingénieur', 'Commerce', 'Alternance', 'Management'];
    activeQuickFilter: string = '';

    // View and sorting
    viewMode: ViewMode = 'grid';
    sortBy: SortOption = 'relevance';

    // Filters Sidebar State
    showFiltersSidebar: boolean = true;

    // === SPECIFIC FILTERS ===


    // Levels
    availableLevels: string[] = ['Bac', 'Bac +2', 'Bachelor (Bac +3)', 'Master (Bac +5)', 'MBA / Spécialisé'];
    selectedLevels: Set<string> = new Set(); // Default: No selection (All)

    // Status
    inscriptionStatus: 'all' | 'open' = 'all'; // Default: All statuses

    // Fields (Filières)
    availableFields: string[] = ['Informatique', 'Commerce', 'Design', 'Santé', 'Art', 'Droit', 'Ingénierie'];
    selectedFields: Set<string> = new Set();

    // Type
    establishmentType: 'all' | 'public' | 'prive' = 'all';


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
        // Handle query params for initial search/filter
        this.route.queryParams.subscribe(params => {
            // Only load from service if no search query params (optional, or prioritize service?)
            // Priority: 1. Query Params (new link), 2. Saved State (nav back), 3. Defaults

            const savedState = this.establishmentService.getStudentFilters();

            if (params['search'] || params['category']) {
                if (params['search']) this.searchTerm = params['search'];
                if (params['category']) this.searchTerm = params['category'];
            } else if (savedState) {
                // Restore state
                this.searchTerm = savedState.searchTerm;
                this.locationTerm = savedState.locationTerm;
                this.activeQuickFilter = savedState.activeQuickFilter;
                this.selectedLevels = savedState.selectedLevels; // Set ref passed
                this.inscriptionStatus = savedState.inscriptionStatus;
                this.selectedFields = savedState.selectedFields;
                this.establishmentType = savedState.establishmentType;
                this.sortBy = savedState.sortBy;
            }

            this.loadEstablishments();
        });

        this.loadFavorites();
    }

    loadEstablishments() {
        this.establishmentService.getEstablishments().subscribe((data: Establishment[]) => {
            this.establishments = data;
            this.applyFilters();
        });
    }

    loadFavorites() {
        const stored = localStorage.getItem('student_favorites');
        if (stored) {
            this.favoriteIds = new Set(JSON.parse(stored));
        }
    }

    saveFavorites() {
        localStorage.setItem('student_favorites', JSON.stringify([...this.favoriteIds]));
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

    // === FILTER ACTIONS ===


    toggleLevel(level: string) {
        if (this.selectedLevels.has(level)) {
            this.selectedLevels.delete(level);
        } else {
            this.selectedLevels.add(level);
        }
        this.applyFilters();
    }

    setInscriptionStatus(status: 'all' | 'open') {
        this.inscriptionStatus = status;
        this.applyFilters();
    }

    toggleField(field: string) {
        if (this.selectedFields.has(field)) {
            this.selectedFields.delete(field);
        } else {
            this.selectedFields.add(field);
        }
        this.applyFilters();
    }

    setEstablishmentType(type: 'all' | 'public' | 'prive') {
        this.establishmentType = type;
        this.applyFilters();
    }

    clearAllFilters() {
        this.selectedLevels.clear();
        this.inscriptionStatus = 'all';
        this.selectedFields.clear();
        this.establishmentType = 'all';
        this.searchTerm = '';
        this.locationTerm = '';
        this.activeQuickFilter = '';
        this.applyFilters();
    }

    // Total active filters count (for badge)
    get activeFiltersCount(): number {
        let count = 0;
        if (this.selectedLevels.size > 0) count += this.selectedLevels.size;
        if (this.inscriptionStatus !== 'all') count++;
        if (this.selectedFields.size > 0) count += this.selectedFields.size;
        if (this.establishmentType !== 'all') count++;
        return count;
    }


    saveFiltersState() {
        this.establishmentService.setStudentFilters({
            searchTerm: this.searchTerm,
            locationTerm: this.locationTerm,
            activeQuickFilter: this.activeQuickFilter,
            selectedLevels: this.selectedLevels,
            inscriptionStatus: this.inscriptionStatus,
            selectedFields: this.selectedFields,
            establishmentType: this.establishmentType,
            sortBy: this.sortBy
        });
    }

    applyFilters() {
        this.saveFiltersState();
        let results = [...this.establishments];

        // 1. Search term
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            results = results.filter(e =>
                e.name.toLowerCase().includes(term) ||
                e.description.toLowerCase().includes(term) ||
                e.category.toLowerCase().includes(term)
            );
        }

        // 2. Location term
        if (this.locationTerm) {
            const term = this.locationTerm.toLowerCase();
            results = results.filter(e =>
                e.address?.toLowerCase().includes(term) ||
                e.city?.toLowerCase().includes(term)
            );
        }

        // 3. Quick filter
        if (this.activeQuickFilter) {
            const filter = this.activeQuickFilter.toLowerCase();
            results = results.filter(e =>
                e.category.toLowerCase().includes(filter) ||
                e.description.toLowerCase().includes(filter)
            );
        }


        // 5. Levels
        // Match if establishment has ANY of the selected levels
        if (this.selectedLevels.size > 0) {
            results = results.filter(e => {
                if (!e.levels) return false;
                // Simple partial string match for mocking real logic
                return e.levels.some((lvl: string) =>
                    Array.from(this.selectedLevels).some(selected =>
                        // Relaxed matching: if 'Bachelor' selected, match 'Licence' or 'Bachelor'
                        (selected.includes('Bachelor') && (lvl.includes('Licence') || lvl.includes('Bachelor'))) ||
                        (selected.includes('Master') && (lvl.includes('Master') || lvl.includes('Ingénieur'))) ||
                        (selected.includes('Bac') && lvl.includes('Bac')) ||
                        lvl.includes(selected)
                    )
                );
            });
        }

        // 6. Status
        if (this.inscriptionStatus === 'open') {
            // Mock status logic from helper
            results = results.filter(e => this.getEstablishmentStatus(e) === 'Ouvert');
        }

        // 7. Fields (Filière)
        if (this.selectedFields.size > 0) {
            results = results.filter(e => {
                const combinedText = (e.specialty + ' ' + e.description).toLowerCase();
                return Array.from(this.selectedFields).some(field => combinedText.includes(field.toLowerCase()));
            });
        }

        // 8. Type
        if (this.establishmentType !== 'all') {
            results = results.filter(e =>
                (this.establishmentType === 'public' && e.type === 'Public') ||
                (this.establishmentType === 'prive' && e.type === 'Privé')
            );
        }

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
                establishments.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case 'recent':
                break;
            case 'relevance':
            default:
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
            if (this.compareIds.size >= 2) {
                alert('Vous pouvez comparer jusqu\'à 2 établissements');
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
        alert('Fonctionnalité de comparaison à venir !');
    }

    // Navigation
    viewDetails(id: number) {
        this.router.navigate(['/student/establishments', id]);
    }

    // Helper methods
    getEstablishmentBadge(establishment: Establishment): string {
        return establishment.type || 'Privé';
    }

    getEstablishmentStatus(establishment: Establishment): string {
        // Mock logic: random open/closed if not provided, or fix based on ID for consistency
        return (establishment.id % 3 === 0) ? 'Fermé' : 'Ouvert';
    }

    getEstablishmentRating(establishment: Establishment): number {
        return establishment.rating || 4.5;
    }

    getStarArray(rating: number): boolean[] {
        const stars: boolean[] = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(i <= Math.floor(rating));
        }
        return stars;
    }
}
