
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SupportService, ContactRequest } from '../../../../core/services/support.service';

interface FaqItem {
    id: number;
    question: string;
    answer: string;
    category: 'Général' | 'Étudiants' | 'Staff';
    isOpen?: boolean;
}

interface GuideItem {
    id: number;
    type: 'VIDEO' | 'ARTICLE';
    duration: string;
    title: string;
    description: string;
    imageUrl?: string;
}

@Component({
    selector: 'app-support',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './support.component.html',
    styleUrls: ['./support.component.scss']
})
export class SupportComponent implements OnInit {

    // Search
    searchTerm: string = '';

    // FAQ Data
    faqCategories: string[] = ['Général', 'Étudiants', 'Staff'];
    selectedFaqCategory: string = 'Général';

    faqs: FaqItem[] = [
        {
            id: 1,
            question: 'Comment créer un compte établissement ?',
            answer: 'Pour créer un compte établissement, cliquez sur "Connexion" en haut à droite, puis sélectionnez "Créer un compte". Choisissez "Établissement" et remplissez le formulaire avec les informations officielles de votre institution.',
            category: 'Général',
            isOpen: false
        },
        {
            id: 2,
            question: 'J\'ai perdu mes identifiants, que faire ?',
            answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion. Entrez votre adresse email enregistrée pour recevoir un lien de réinitialisation sécurisé.',
            category: 'Général',
            isOpen: false
        },
        {
            id: 3,
            question: 'Quels sont les délais de traitement des dossiers ?',
            answer: 'Les dossiers standards sont traités sous 48h ouvrées. Pour les périodes de forte affluence (septembre-octobre), le délai peut s\'étendre jusqu\'à 5 jours ouvrés.',
            category: 'Général',
            isOpen: false
        },
        {
            id: 4,
            question: 'Comment modifier ma demande d\'inscription ?',
            answer: 'Accédez à votre espace étudiant, rubrique "Mes Inscriptions". Si le dossier est encore "En attente", vous pouvez le modifier. Sinon, contactez le support.',
            category: 'Étudiants',
            isOpen: false
        },
        {
            id: 5,
            question: 'Comment publier une annonce officielle ?',
            answer: 'Depuis le tableau de bord Établissement, allez dans "Communication" > "Nouvelle Annonce".',
            category: 'Staff',
            isOpen: false
        }
    ];

    filteredFaqs: FaqItem[] = [];

    // Guides Data
    guides: GuideItem[] = [
        {
            id: 1,
            type: 'VIDEO',
            duration: '3 MIN',
            title: 'Premiers pas sur la plateforme',
            description: 'Découvrez comment naviguer et configurer votre profil en quelques minutes.',
            imageUrl: 'assets/images/guide-video.jpg'
        },
        {
            id: 2,
            type: 'ARTICLE',
            duration: '5 MIN',
            title: 'Guide complet de l\'inscription',
            description: 'Toutes les étapes et documents nécessaires pour valider votre dossier.',
            imageUrl: 'assets/images/guide-article.jpg'
        }
    ];

    // Contact Form
    contactData: ContactRequest = {
        name: '',
        email: '',
        subject: '', // Will be set by select
        message: ''
    };
    isSubmitting = false;
    submitSuccess = false;

    constructor(private supportService: SupportService) { }

    ngOnInit() {
        this.filterFaqs();
    }

    setFaqCategory(cat: string) {
        this.selectedFaqCategory = cat;
        this.filterFaqs();
    }

    filterFaqs() {
        if (this.selectedFaqCategory === 'All') {
            this.filteredFaqs = this.faqs;
        } else {
            this.filteredFaqs = this.faqs.filter(f => f.category === this.selectedFaqCategory);
        }

        // Ensure at least one is open if desired, or none.
    }

    toggleFaq(id: number) {
        const faq = this.faqs.find(f => f.id === id);
        if (faq) {
            faq.isOpen = !faq.isOpen;
        }
    }

    onSubmit(form: NgForm) {
        if (form.valid) {
            this.isSubmitting = true;
            console.log('Sending message:', this.contactData);

            // Simulate API call
            setTimeout(() => {
                this.isSubmitting = false;
                this.submitSuccess = true;
                form.resetForm();
                setTimeout(() => this.submitSuccess = false, 5000);
            }, 1500);
        }
    }
}
