export type NewsCategory = 'Inscriptions' | 'Établissements' | 'Calendrier' | 'Maintenance' | 'Annonces officielles' | 'Vie Étudiante' | 'Événements' | 'Académique' | 'Partenaires' | 'Universite';
export type NewsAudience = 'Étudiant' | 'Parent' | 'Établissement' | 'Tous';

export interface News {
    id: number;
    title: string;
    summary: string;
    content?: string;
    imageUrl?: string;
    date: Date;
    category: NewsCategory;
    audience: NewsAudience;
    author: string;
    isImportant: boolean;
}
