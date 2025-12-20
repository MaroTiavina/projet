import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { News, NewsCategory, NewsAudience } from '../../../core/models/news.model';
import { NewsService } from '../../../core/services/news.service';

@Component({
    selector: 'app-student-news-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './student-news-list.component.html',
    styleUrls: ['./student-news-list.component.scss']
})
export class StudentNewsListComponent implements OnInit {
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
            // Filter initially for student audience or general news if preferred, 
            // but keeping logic same as public for now as requested.
            // Maybe we should pre-select 'Étudiant' audience? 
            // User asked for "same design", implies same functionality too. 
            // I'll keep it broad but maybe highlight student news.

            this.importantNews = data.filter(n => n.isImportant);
            this.filterNews();
        });
    }

    filterNews() {
        this.filteredNews = this.allNews.filter(news => {
            const matchSearch = news.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                news.summary.toLowerCase().includes(this.searchTerm.toLowerCase());
            const matchCategory = this.selectedCategory ? news.category === this.selectedCategory : true;
            const matchAudience = this.selectedAudience ? news.audience === this.selectedAudience : true;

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
