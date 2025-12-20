import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface QuestionnaireData {
    level: string; // e.g., 'Terminale', 'Bac'
    interests: string[]; // e.g., ['Sciences', 'Art']
    goal: string; // e.g., 'Ingénieur', 'Avocat'
}

export interface OrientationResult {
    establishmentName: string;
    category: string;
    matchScore: number; // 0-100
    reason: string;
    imageUrl?: string;
}

export interface Guide {
    title: string;
    summary: string;
    type: 'Article' | 'Vidéo' | 'PDF';
    imageUrl?: string;
}

@Injectable({
    providedIn: 'root'
})
export class OrientationService {

    constructor() { }

    submitQuestionnaire(data: QuestionnaireData): Observable<OrientationResult[]> {
        // Mock logic: return results based on interests for demo
        // In a real app, this would be a complex algorithm or AI call

        let results: OrientationResult[] = [];

        if (data.interests.includes('Sciences') || data.interests.includes('Technologie')) {
            results.push({
                establishmentName: 'Université des Sciences et Technologies',
                category: 'Université',
                matchScore: 95,
                reason: 'Excellent programmes en sciences dures et infrastructures de recherche.',
                imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop'
            });
            results.push({
                establishmentName: 'Ecole Polytechnique',
                category: 'Ecole',
                matchScore: 90,
                reason: 'Parfait pour votre ambition de devenir ingénieur.',
                imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop'
            });
        }

        if (data.interests.includes('Commerce') || data.interests.includes('Gestion')) {
            results.push({
                establishmentName: 'Institut Supérieur de Commerce',
                category: 'Institut',
                matchScore: 92,
                reason: 'Formation pratique et réseau d\'entreprises solide.',
                imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop'
            });
        }

        if (data.interests.includes('Art') || data.interests.includes('Littérature')) {
            results.push({
                establishmentName: 'Institut des Arts Graphiques',
                category: 'Institut',
                matchScore: 88,
                reason: 'Cadre idéal pour développer votre créativité.',
                imageUrl: 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?q=80&w=2070&auto=format&fit=crop'
            });
            results.push({
                establishmentName: 'Université des Lettres Modernes',
                category: 'Université',
                matchScore: 85,
                reason: 'Approfondissez votre culture littéraire.',
                imageUrl: 'https://images.unsplash.com/photo-1592280771884-1cd5826af18e?q=80&w=1974&auto=format&fit=crop'
            });
        }

        // Fallback if no specific match
        if (results.length === 0) {
            results.push({
                establishmentName: 'Université d\'Antananarivo',
                category: 'Université',
                matchScore: 80,
                reason: 'Une formation pluridisciplinaire pour explorer vos options.',
                imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop'
            });
        }

        return of(results); // Immediate return
    }

    getGuides(): Observable<Guide[]> {
        return of([
            {
                title: 'Comment choisir sa filière après le Bac ?',
                summary: 'Les questions à se poser pour ne pas se tromper d\'orientation.',
                type: 'Article',
                imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1973&auto=format&fit=crop'
            },
            {
                title: 'Les métiers du futur à Madagascar',
                summary: 'Découvrez les secteurs qui recrutent et les compétences recherchées.',
                type: 'Vidéo',
                imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop'
            },
            {
                title: 'Comparatif : Université Publique vs Privée',
                summary: 'Avantages, inconvénients, coûts et débouchés.',
                type: 'PDF',
                imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop'
            }
        ]);
    }
}
