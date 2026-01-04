
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { News } from '../../../../../core/models/news.model';

// Extended interface for the view
interface NewsDisplay extends News {
    type: 'urgent' | 'standard' | 'highlight' | 'status';
    establishment?: string;
    establishmentIcon?: string;
    timeAgo?: string;
    isRead?: boolean;
    authorIcon?: string;
}

interface AgendaItem {
    day: string;
    month: string;
    title: string;
    time: string;
    location: string;
}

@Component({
    selector: 'app-news-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './news-list.component.html',
    styleUrls: ['./news-list.component.scss']
})
export class NewsListComponent implements OnInit {
    // Filters
    categories: string[] = ['Toutes les catégories', 'Annonces officielles', 'Établissements', 'Inscriptions', 'Vie étudiante'];
    selectedCategory: string = 'Toutes les catégories';

    filterDate: string = 'Ce mois';
    filterEstablishment: string = 'Tout';
    filterImportance: string = 'Tout';
    unreadOnly: boolean = false;

    // Sidebar Filters
    // Renamed to generic "Establishments" for public view context, keeping functionality
    myEstablishments = [
        { id: 'univ', name: 'Université d\'Antananarivo', checked: true, code: 'UA', color: 'blue' },
        { id: 'crous', name: 'CROUS / CNAPS', checked: true, code: 'CR', color: 'green' },
        { id: 'bu', name: 'Bibliothèque U.', checked: false, code: 'BU', color: 'purple' }
    ];

    // News Data
    newsList: NewsDisplay[] = [];

    // Agenda Data
    agendaItems: AgendaItem[] = [
        { day: '15', month: 'SEP', title: 'Fin inscriptions Admin.', time: 'Toute la journée', location: '' },
        { day: '20', month: 'SEP', title: 'Conférence IA', time: '14:00 - Amphi B', location: 'Amphi B' }
    ];

    isLoading = false;

    constructor() { }

    ngOnInit() {
        this.loadMockNews();
    }

    loadMockNews() {
        this.newsList = [
            {
                id: 1,
                title: 'Inscription administrative 2024-2025',
                summary: 'La date limite pour finaliser votre inscription administrative approche. Veuillez vérifier que toutes vos pièces justificatives ont bien été transmises avant le 15 septembre.',
                date: new Date(),
                category: 'Annonces officielles',
                audience: 'Étudiant',
                author: 'Administration',
                isImportant: true,
                type: 'urgent',
                establishment: 'Université d\'Antananarivo',
                timeAgo: 'Il y a 2 heures',
                imageUrl: '', // No image for urgent card top part
                content: ''
            },
            {
                id: 2,
                title: 'Ouverture des inscriptions aux clubs sportifs',
                summary: 'Le Service des Sports vous invite à découvrir la liste des activités proposées pour ce semestre. Badminton, natation, escalade... Inscrivez-vous vite !',
                date: new Date(),
                category: 'Vie étudiante' as any, // Cast for custom categories
                audience: 'Tous',
                author: 'Service des Sports',
                isImportant: false,
                type: 'standard',
                timeAgo: 'Hier',
                imageUrl: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&q=80',
                authorIcon: 'S'
            },
            {
                id: 3,
                title: 'Versement de la mensualité de septembre',
                summary: 'Les virements des bourses sur critères sociaux ont été effectués ce matin. Comptez 2 à 3 jours ouvrés pour que les fonds apparaissent.',
                date: new Date(),
                category: 'Annonces officielles', // "Bourses & Aides" in visual
                audience: 'Étudiant',
                author: 'CROUS',
                isImportant: false,
                type: 'status',
                timeAgo: 'Il y a 2 jours',
                establishmentIcon: '/assets/logos/crous.png'
            },
            {
                id: 4,
                title: 'Conférence : L\'IA dans l\'éducation',
                summary: 'Rejoignez-nous le 20 septembre dans l\'Amphi B pour une conférence exclusive avec des experts du domaine.',
                date: new Date(),
                category: 'Événements',
                audience: 'Tous',
                author: 'Dépt. Informatique',
                isImportant: false,
                type: 'highlight',
                timeAgo: '20 Sept.',
                imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80'
            }
        ];
    }

    selectCategory(cat: string) {
        this.selectedCategory = cat;
    }

    toggleEstablishment(id: string) {
        const est = this.myEstablishments.find(e => e.id === id);
        if (est) est.checked = !est.checked;
    }
}
