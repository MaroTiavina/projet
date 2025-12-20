import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { News, NewsCategory, NewsAudience } from '../../../core/models/news.model';
import { NewsService } from '../../../core/services/news.service';

@Component({
    selector: 'app-news-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './news-list.component.html',
    styleUrls: ['./news-list.component.scss']
})
export class NewsListComponent implements OnInit {
    allNews: News[] = [];
    filteredNews: News[] = [];
    importantNews: News[] = [];

    // Filters
    searchTerm: string = '';
    selectedCategory: string = '';
    selectedAudience: string = '';

    categories: NewsCategory[] = ['Inscriptions', 'Établissements', 'Calendrier', 'Maintenance', 'Annonces officielles'];
    audiences: NewsAudience[] = ['Étudiant', 'Parent', 'Établissement'];

    constructor(private newsService: NewsService) { }

    ngOnInit() {
        this.loadNews();
    }

    loadNews() {
        this.newsService.getNews().subscribe(data => {
            this.allNews = data;
            this.importantNews = data.filter(n => n.isImportant);
            this.filterNews();
        });
    }

    filterNews() {
        this.filteredNews = this.allNews.filter(news => {
            const term = this.searchTerm.toLowerCase().trim();
            const matchSearch = !term ||
                news.title.toLowerCase().includes(term) ||
                news.summary.toLowerCase().includes(term);

            const matchCategory = this.selectedCategory ? news.category === this.selectedCategory : true;

            // Allow 'Tous' to appear for any audience selection
            const matchAudience = this.selectedAudience
                ? (news.audience === this.selectedAudience || news.audience === 'Tous')
                : true;

            return matchSearch && matchCategory && matchAudience;
        });
    }

    resetFilters() {
        this.searchTerm = '';
        this.selectedCategory = '';
        this.selectedAudience = '';
        this.filterNews();
    }
}
