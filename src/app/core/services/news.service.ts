import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { News } from '../models/news.model';

@Injectable({
    providedIn: 'root'
})
export class NewsService {
    private newsList: News[] = [
        {
            id: 1,
            title: 'Ouverture des Inscriptions 2026',
            summary: 'La campagne d\'inscription pour l\'année universitaire 2025-2026 commence dès ce lundi. Préparez vos dossiers numériques.',
            date: new Date('2025-08-15'),
            category: 'Inscriptions',
            audience: 'Étudiant',
            author: 'Administration Centrale',
            isImportant: true,
            imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 2,
            title: 'Maintenance planifiée de la plateforme',
            summary: 'Une maintenance technique aura lieu ce samedi de 22h à 02h. L\'accès sera temporairement indisponible.',
            date: new Date('2025-09-01'),
            category: 'Maintenance',
            audience: 'Tous',
            author: 'Support Technique',
            isImportant: true, // Critical Announcement
            imageUrl: '' // Icon based
        } as any, // "Tous" isn't in strict type but useful for demo
        {
            id: 3,
            title: 'Nouveaux partenariats avec les entreprises',
            summary: 'Plusieurs établissements ont signé des accords pour faciliter les stages des étudiants en fin de cycle.',
            date: new Date('2025-07-20'),
            category: 'Établissements',
            audience: 'Étudiant',
            author: 'Direction des Partenariats',
            isImportant: false,
            imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 4,
            title: 'Calendrier des examens nationaux',
            summary: 'Les dates des examens officiels (Baccalauréat, BEPC) sont désormais disponibles. Consultez le planning.',
            date: new Date('2025-06-10'),
            category: 'Calendrier',
            audience: 'Parent',
            author: 'Ministère de l\'Education',
            isImportant: false,
            imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 5,
            title: 'Guide pour les nouveaux bacheliers',
            summary: 'Un guide complet pour vous aider à choisir votre filière et réussir votre première année.',
            date: new Date('2025-08-01'),
            category: 'Annonces officielles',
            audience: 'Étudiant',
            author: 'Orientation Scolaire',
            isImportant: false,
            imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1973&auto=format&fit=crop'
        }
    ];

    getNews(): Observable<News[]> {
        // Sort by date desc by default
        return of(this.newsList.sort((a, b) => b.date.getTime() - a.date.getTime()));
    }

    getImportantNews(): Observable<News[]> {
        return of(this.newsList.filter(n => n.isImportant));
    }
}
