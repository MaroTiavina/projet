import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface FAQItem {
    id: number;
    question: string;
    answer: string;
    category: string;
}

export interface GuideItem {
    id: number;
    title: string;
    summary: string;
    type: 'Article' | 'Vidéo' | 'PDF';
    icon: string;
}

export interface ContactRequest {
    name: string;
    email: string;
    subject: string;
    message: string;
}

@Injectable({
    providedIn: 'root'
})
export class SupportService {

    constructor() { }

    getFAQs(): Observable<FAQItem[]> {
        const faqs: FAQItem[] = [
            {
                id: 1,
                question: 'Comment réinitialiser mon mot de passe ?',
                answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion. Entrez votre email pour recevoir un lien de réinitialisation sécurisé.',
                category: 'Compte'
            },
            {
                id: 2,
                question: 'Mon dossier a été refusé, que faire ?',
                answer: 'Vérifiez le motif du refus dans votre espace personnel. Vous pouvez corriger les documents manquants ou erronés et soumettre à nouveau votre dossier.',
                category: 'Inscription'
            },
            {
                id: 3,
                question: 'Quels sont les frais d\'inscription ?',
                answer: 'Les frais varient selon l\'établissement sélectionné. Cette information est disponible sur la fiche détaillée de chaque établissement.',
                category: 'Paiement'
            },
            {
                id: 4,
                question: 'Comment contacter un établissement ?',
                answer: 'Vous pouvez utiliser le bouton "Contacter" sur la fiche de l\'établissement ou trouver leurs coordonnées téléphoniques dans la section "Contact".',
                category: 'Général'
            }
        ];
        return of(faqs);
    }

    getGuides(): Observable<GuideItem[]> {
        const guides: GuideItem[] = [
            {
                id: 1,
                title: 'Comment créer un compte ?',
                summary: 'Guide étape par étape pour votre première connexion.',
                type: 'Vidéo',
                icon: '👤'
            },
            {
                id: 2,
                title: 'S\'inscrire à un établissement',
                summary: 'Toutes les étapes pour valider votre candidature.',
                type: 'PDF',
                icon: '📝'
            },
            {
                id: 3,
                title: 'Suivre ma candidature',
                summary: 'Comprendre les statuts de votre dossier en temps réel.',
                type: 'Article',
                icon: '📊'
            },
            {
                id: 4,
                title: 'Documents requis',
                summary: 'Liste des pièces justificatives à préparer.',
                type: 'Article',
                icon: '📂'
            }
        ];
        return of(guides);
    }

    submitContact(data: ContactRequest): Observable<boolean> {
        // Mock backend calling
        console.log('Contact form submitted:', data);
        return of(true).pipe(delay(1500));
    }
}
