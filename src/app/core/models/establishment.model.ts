export interface Establishment {
    id: number;
    name: string;
    category: 'Université' | 'Institut' | 'Centre de formation' | 'Ecole';
    description: string;
    phone: string;
    imageUrl: string;
    address?: string;
    city?: string;
    type?: 'Public' | 'Privé';
    rating?: number;
    reviewCount?: number;
    specialty?: string;
    levels?: string[];
    logo?: string;
}

// Extended model for detail page
export interface EstablishmentDetail extends Establishment {
    // Hero Information
    logo?: string;
    levels: string[]; // e.g., ['Licence', 'Master', 'Doctorat']
    location: {
        city: string;
        region: string;
        address: string;
        coordinates?: { lat: number; lng: number };
    };
    badges: {
        verified: boolean;
        registrationOpen: boolean;
    };

    // About
    fullDescription: string;
    history: string;
    mission: string;
    vision: string;
    values: string[];

    // Administrative Info
    authority: string; // Tutelle
    foundedYear: number;
    legalStatus: string;
    teachingType: string[]; // Présentiel, en ligne, hybride

    // Programs
    programs: Program[];

    // Admission
    admissionRequirements: {
        minimumLevel: string;
        criteria: string[];
        requiredDocuments: string[];
        importantDates: ImportantDate[];
    };

    // Enrollment Process
    enrollmentSteps: string[];

    // Academic Calendar
    academicCalendar: {
        registrationPeriod: string;
        deadline: string;
        startDate: string;
    };

    // Media
    gallery: GalleryItem[];

    // Highlights
    highlights: string[];

    // Statistics
    stats?: {
        successRate?: number;
        studentsCount?: number;
        teachersCount?: number;
    };

    // FAQ
    faq: FAQItem[];

    // Services & Features (New)
    features?: {
        wifi: boolean;
        cafeteria: boolean;
        library: boolean;
        housing: boolean;
        sports: boolean;
        health: boolean; // Infirmerie
    };

    // Ratings (New)
    rating?: number;
    reviewCount?: number;
    reviewsDistribution?: {
        5: number;
        4: number;
        3: number;
        2: number;
        1: number;
    };

    // Opening Hours (New)
    openingHours?: {
        weekday: string; // e.g. "08:00 - 20:00"
        weekend: string; // e.g. "09:00 - 18:00" or "Fermé"
        isOpenNow: boolean;
    };

    // Contact (Enhanced)
    email: string;
    website?: string;
    socialMedia?: {
        facebook?: string;
        linkedin?: string;
        twitter?: string;
    };
}

export interface Program {
    id: number;
    name: string;
    level: string; // Licence, Master, Doctorat, BTS, etc.
    duration: string; // 3 ans, 2 ans, etc.
    diploma: string;
    description?: string;
    careerProspects?: string[]; // Débouchés professionnels
    requiresLogin?: boolean;
}

export interface ImportantDate {
    label: string;
    date: string;
}

export interface GalleryItem {
    type: 'image' | 'video';
    url: string;
    caption: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}
