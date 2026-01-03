
import { EstablishmentDetail } from '../../../../../core/models/establishment.model';

export const ESTABLISHMENTS_DATA: EstablishmentDetail[] = [
    // 1. UNIVERSITÉ D'ANTANANARIVO
    {
        id: 1,
        name: 'Université d\'Antananarivo',
        category: 'Université',
        description: 'La plus ancienne et prestigieuse université de Madagascar, pôle d\'excellence académique.',
        phone: '+261 20 22 227 32',
        imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
        logo: '/assets/logos/univ-tana.jpg',
        type: 'Public',
        levels: ['Licence', 'Master', 'Doctorat'],
        specialty: 'Pluridisciplinaire (Sciences, Droit, Lettres...)',
        address: 'Ankatso, 101 Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ankatso, 101 Antananarivo',
            coordinates: { lat: -18.913527823157143, lng: 47.551876416883765 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Université d\'Antananarivo, temple du savoir depuis 1961, est la plus grande et la plus ancienne université de Madagascar. Située sur la colline historique d\'Ankatso, elle offre une formation de qualité dans de nombreux domaines académiques et scientifiques, formant l\'élite intellectuelle malgache depuis plus de 60 ans. Elle regroupe plusieurs facultés et écoles supérieures de renom.',
        history: 'Fondée en 1961, l\'Université d\'Antananarivo est née de la fusion de plusieurs établissements d\'enseignement supérieur coloniaux. Elle a formé la majorité des cadres malgaches depuis l\'indépendance et continue de jouer un rôle central dans le développement du pays.',
        mission: 'Former des cadres compétents et éthiques pour le développement durable de Madagascar',
        vision: 'Devenir une université d\'excellence reconnue au niveau international et contributrice au rayonnement scientifique africain',
        values: ['Excellence académique', 'Intégrité', 'Innovation', 'Service à la nation', 'Équité'],
        authority: 'Ministère de l\'Enseignement Supérieur et de la Recherche Scientifique (MESUPRES)',
        foundedYear: 1961,
        legalStatus: 'Établissement Public à Caractère Scientifique et Culturel (EPSC)',
        teachingType: ['Présentiel', 'Cours magistraux', 'Travaux dirigés', 'Travaux pratiques', 'Recherche'],
        programs: [
            {
                id: 1,
                name: 'Licence en Droit',
                level: 'Licence (L3)',
                duration: '3 ans',
                diploma: 'Licence en Droit',
                description: 'Formation juridique complète couvrant le droit civil, pénal, administratif et constitutionnel. Préparation aux concours de la magistrature et professions juridiques.',
                careerProspects: ['Avocat', 'Magistrat', 'Notaire', 'Juriste d\'entreprise', 'Fonctionnaire'],
                requiresLogin: true
            },
            {
                id: 2,
                name: 'Doctorat en Médecine',
                level: 'Doctorat',
                duration: '7 ans',
                diploma: 'Docteur en Médecine',
                description: 'Formation médicale d\'excellence alliant théorie et stages hospitaliers intensifs au sein du CHU JRA.',
                careerProspects: ['Médecin généraliste', 'Chirurgien', 'Spécialiste', 'Chercheur', 'Directeur d\'hôpital'],
                requiresLogin: true
            },
            {
                id: 3,
                name: 'Master en Économie du Développement',
                level: 'Master (M2)',
                duration: '2 ans',
                diploma: 'Master en Sciences Économiques',
                description: 'Spécialisation axée sur les problématiques économiques des pays en développement, analyses macro-économiques et politiques publiques.',
                careerProspects: ['Économiste', 'Analyste financier', 'Consultant international', 'Cadre bancaire'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat',
            criteria: ['Sélection sur dossier', 'Concours d\'entrée très sélectif (Médecine, Polytechnique)', 'Entretien pour certaines filières'],
            requiredDocuments: ['Relevés de notes du Bac', 'Diplôme du Bac certifié', 'Acte de naissance', 'Photos d\'identité', 'Certificat de résidence'],
            importantDates: [
                { label: 'Ouverture des inscriptions', date: 'Août 2025' },
                { label: 'Concours d\'entrée', date: 'Septembre - Octobre 2025' },
                { label: 'Rentrée académique', date: 'Novembre 2025' }
            ]
        },
        enrollmentSteps: [
            'Pré-inscription en ligne sur le site de l\'université',
            'Paiement des droits de concours',
            'Passation des épreuves écrites',
            'Consultation des résultats',
            'Inscription administrative et pédagogique pour les admis'
        ],
        academicCalendar: {
            registrationPeriod: 'Août - Octobre',
            deadline: '31 Octobre 2025',
            startDate: 'Novembre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80', caption: 'Vue panoramique d\'Ankatso' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', caption: 'Bibliothèque Universitaire' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80', caption: 'L\'Esplanade' }
        ],
        highlights: [
            'Plus grande université du pays',
            'Recherche scientifique de pointe',
            'Professeurs de renommée internationale',
            'Réseau d\'anciens élèves immense',
            'Campus historique'
        ],
        stats: { successRate: 75, studentsCount: 25000, teachersCount: 800 },
        faq: [
            { question: 'Quels sont les frais d\'inscription?', answer: 'Les droits d\'inscription sont très accessibles pour les nationaux, environ 50 000 Ar par an selon la faculté.' },
            { question: 'Y a-t-il des logements?', answer: 'Oui, les cités universitaires d\'Ankatso hébergent des milliers d\'étudiants, sur critères sociaux et d\'éloignement.' }
        ],
        email: 'scolarite@univ-antananarivo.mg',
        website: 'http://www.univ-antananarivo.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: true, sports: true, health: true },
        rating: 4.6,
        reviewCount: 1250,
        reviewsDistribution: { 5: 800, 4: 300, 3: 100, 2: 30, 1: 20 },
        openingHours: { weekday: '07:30 - 17:00', weekend: '08:00 - 12:00', isOpenNow: true }
    },

    // 2. INSCAE
    {
        id: 2,
        name: 'INSCAE',
        category: 'Institut',
        description: 'Institut National des Sciences Comptables et de l\'Administration d\'Entreprises. La référence en gestion.',
        phone: '+261 20 22 201 19',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
        logo: '/assets/logos/inscae.jpg',
        type: 'Public',
        levels: ['Licence', 'Master', 'Expertise'],
        specialty: 'Management, Comptabilité, Finance',
        address: '67ha, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: '67ha, Antananarivo',
            coordinates: { lat: -18.9105, lng: 47.5167 }
        },
        badges: { verified: true, registrationOpen: false },
        fullDescription: 'L\'INSCAE est l\'école de référence à Madagascar pour la formation en comptabilité, contrôle de gestion, finance et administration des entreprises. Réputée pour sa rigueur et l\'excellence de ses diplômés, elle forme les futurs experts-comptables et cadres dirigeants du pays.',
        history: 'Créé en 1981, l\'INSCAE a su maintenir un standard de qualité élevé grâce à des partenariats internationaux et une pédagogie exigeante.',
        mission: 'Former des professionnels de haut niveau en gestion et administration',
        vision: 'Rester le leader national en formation de gestion',
        values: ['Rigueur', 'Excellence', 'Professionnalisme'],
        authority: 'MESUPRES / Tutelle Financière du Ministère des Finances',
        foundedYear: 1981,
        legalStatus: 'Établissement Public',
        teachingType: ['Présentiel', 'Travaux de groupe', 'Stages obligatoires'],
        programs: [
            {
                id: 4,
                name: 'Licence en Sciences Comptables',
                level: 'Licence (L3)',
                duration: '3 ans',
                diploma: 'Diplôme Supérieur Spécialisé en Sciences Comptables',
                description: 'Formation pointue en comptabilité générale et analytique, droit fiscal et audit.',
                careerProspects: ['Comptable', 'Assistant auditeur', 'Contrôleur de gestion junior'],
                requiresLogin: true
            },
            {
                id: 5,
                name: 'Master en Administration d\'Entreprises (MBA)',
                level: 'Master (M2)',
                duration: '2 ans',
                diploma: 'MBA',
                description: 'Formation pour cadres et managers, axée sur la stratégie d\'entreprise et le leadership.',
                careerProspects: ['Directeur Admin et Financier', 'Directeur Général', 'Consultant Senior'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat Séries C, D, G',
            criteria: ['Concours très sélectif (Maths, Français, Culture G, Anglais)', 'Entretien'],
            requiredDocuments: ['Dossier complet', 'Photos', 'Relevés de notes'],
            importantDates: [
                { label: 'Concours', date: 'Septembre 2025' }
            ]
        },
        enrollmentSteps: ['Inscription au concours', 'Passation des épreuves', 'Publication des admis', 'Inscription définitive'],
        academicCalendar: { registrationPeriod: 'Août - Septembre', deadline: 'Septembre', startDate: 'Octobre' },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200', caption: 'Salles de cours modernes' }
        ],
        highlights: ['Taux d\'employabilité exceptionnel', 'Partenariats entreprises solides', 'Réseau Alumni puissant'],
        stats: { successRate: 90, studentsCount: 2000, teachersCount: 150 },
        faq: [{ question: 'Le concours est-il difficile?', answer: 'Oui, c\'est l\'un des plus sélectifs de Madagascar.' }],
        email: 'inscae@inscae.mg',
        website: 'http://www.inscae.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: true },
        rating: 4.8,
        reviewCount: 450,
        reviewsDistribution: { 5: 350, 4: 90, 3: 10, 2: 0, 1: 0 }
    },

    // 3. ISPM
    {
        id: 3,
        name: 'ISPM (Polytechnique)',
        category: 'Institut',
        description: 'Formation d\'excellence en ingénierie et technologies. L\'école des ingénieurs bâtisseurs.',
        phone: '+261 34 05 123 45',
        imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        logo: '/assets/logos/ispm.png',
        type: 'Privé',
        levels: ['Licence', 'Ingéniorat', 'Master'],
        specialty: 'Informatique, Polytechnique, Génie Civil',
        address: 'Lot II C 66 Ambatoroka, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Lot II C 66 Ambatoroka, Antananarivo',
            coordinates: { lat: -18.9162, lng: 47.5670 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Institut Supérieur Polytechnique de Madagascar (ISPM) est un établissement pionnier dans l\'enseignement supérieur privé technologique. Il forme des ingénieurs opérationnels et innovants dans divers domaines : Informatique, Génie Civil, Électronique, Management, etc.',
        history: 'Depuis plus de 30 ans, l\'ISPM contribue à l\'industrialisation de Madagascar en fournissant des compétences techniques de haut niveau.',
        mission: 'Former des ingénieurs entrepreneurs et compétents',
        vision: 'Être le creuset de l\'innovation technologique à Madagascar',
        values: ['Innovation', 'Discipline', 'Travail'],
        authority: 'MESUPRES (Homologué)',
        foundedYear: 1993,
        legalStatus: 'Institut Privé Agréé',
        teachingType: ['Présentiel', 'Projets', 'Laboratoire'],
        programs: [
            {
                id: 6,
                name: 'Ingénieur en Informatique',
                level: 'Ingénieur (Bac+5)',
                duration: '5 ans',
                diploma: 'Diplôme d\'Ingénieur en Informatique',
                description: 'Formation complète en développement logiciel, réseaux, IA et systèmes d\'information.',
                careerProspects: ['Développeur Fullstack', 'Architecte Système', 'Chef de projet IT'],
                requiresLogin: true
            },
            {
                id: 7,
                name: 'Génie Civil',
                level: 'Ingénieur (Bac+5)',
                duration: '5 ans',
                diploma: 'Diplôme d\'Ingénieur en BTP',
                description: 'Conception et réalisation d\'ouvrages d\'art, bâtiments et infrastructures.',
                careerProspects: ['Ingénieur BTP', 'Conducteur de travaux', 'Chef de chantier'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat Scientifique',
            criteria: ['Test de niveau', 'Entretien de motivation'],
            requiredDocuments: ['Baccalauréat', 'Dossier scolaire', 'Photos'],
            importantDates: [{ label: 'Rentrée 1ère année', date: 'Octobre 2025' }]
        },
        enrollmentSteps: ['Dépôt de dossier', 'Test', 'Inscription'],
        academicCalendar: { registrationPeriod: 'Août - Octobre', deadline: 'Octobre', startDate: 'Novembre' },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1581094794320-c91bed7deb28?w=1200', caption: 'Laboratoire d\'électronique' }
        ],
        highlights: ['Laboratoires équipés', 'Partenariats industriels', 'Vie associative riche'],
        stats: { successRate: 85, studentsCount: 1500, teachersCount: 100 },
        faq: [],
        email: 'contact@ispm.mg',
        website: 'http://www.ispm.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: true },
        rating: 4.5,
        reviewCount: 200,
        reviewsDistribution: { 5: 100, 4: 80, 3: 15, 2: 5, 1: 0 }
    },

    // 4. UCM
    {
        id: 4,
        name: 'UCM (Université Catholique de Madagascar)',
        category: 'Université',
        description: 'Excellence académique et valeurs humaines. Une université de référence.',
        phone: '+261 20 22 411 96',
        imageUrl: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&q=80',
        logo: '/assets/logos/ucm.jpg',
        type: 'Privé',
        levels: ['Licence', 'Master', 'Doctorat'],
        specialty: 'Sciences Sociales, Droit, Théologie',
        address: 'Ambatoroka, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ambatoroka, Antananarivo',
            coordinates: { lat: -18.918, lng: 47.530 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Université Catholique de Madagascar (UCM) est reconnue pour la qualité de son enseignement et son cadre propice aux études. Elle propose des formations en Droit, Sciences Sociales, Gestion, et Philosophie, avec une approche centrée sur l\'humain et l\'éthique.',
        history: 'Héritière de la tradition intellectuelle catholique, l\'UCM moderne continue de promouvoir l\'excellence et la recherche de la vérité.',
        mission: 'Éduquer pour servir',
        vision: 'Être un phare de savoir et de valeurs',
        values: ['Foi', 'Excellence', 'Service'],
        authority: 'Saint Siège / MESUPRES',
        foundedYear: 2000,
        legalStatus: 'Université Privée Catholique',
        teachingType: ['Présentiel', 'Séminaires'],
        programs: [
            {
                id: 8,
                name: 'Licence en Sciences Sociales',
                level: 'Licence',
                duration: '3 ans',
                diploma: 'Licence',
                careerProspects: ['Travailleur social', 'Chargé de projet ONG', 'Analyste politique'],
                requiresLogin: true
            },
            {
                id: 9,
                name: 'Master en Droit Public',
                level: 'Master',
                duration: '2 ans',
                diploma: 'Master',
                careerProspects: ['Fonctionnaire international', 'Consultant juridique'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat',
            criteria: ['Test écrit', 'Entretien'],
            requiredDocuments: ['Dossier scolaire', 'Lettre de motivation', 'Recommandation'],
            importantDates: [{ label: 'Tests', date: 'Août et Septembre' }]
        },
        enrollmentSteps: ['Dépôt dossier', 'Test', 'Entretien', 'Inscription'],
        academicCalendar: { registrationPeriod: 'Août - Octobre', deadline: 'Octobre', startDate: 'Novembre' },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200', caption: 'Campus d\'Ambatoroka' }
        ],
        highlights: ['Cadre verdoyant et calme', 'Bibliothèque de référence', 'Formation humaine intégrale'],
        stats: { successRate: 92, studentsCount: 1200, teachersCount: 80 },
        faq: [],
        email: 'info@ucm.mg',
        website: 'http://www.ucm.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: true },
        rating: 4.7,
        reviewCount: 300,
        reviewsDistribution: { 5: 200, 4: 80, 3: 20, 2: 0, 1: 0 }
    },

    // 5. ISCAM
    {
        id: 5,
        name: 'ISCAM',
        category: 'Institut',
        description: 'Institut Supérieur de la Communication, des Affaires et du Management. Be the change.',
        phone: '+261 20 22 686 21',
        imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80',
        logo: '/assets/logos/iscam.jpg',
        type: 'Privé',
        levels: ['Licence', 'Master'],
        specialty: 'Management, Communication, Marketing',
        address: 'Ankadifotsy, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ankadifotsy, Antananarivo',
            coordinates: { lat: -18.905, lng: 47.530 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'ISCAM est la première école de management accréditée ISO 9001 à Madagascar. Elle se distingue par son approche pédagogique moderne, ses relations étroites avec le monde de l\'entreprise et son ouverture internationale.',
        history: 'Fondé en 1990, l\'ISCAM a révolutionné l\'enseignement du management à Madagascar en introduisant des méthodes anglo-saxonnes.',
        mission: 'Former des managers leaders et citoyens',
        vision: 'World class school',
        values: ['Respect', 'Intégrité', 'Excellence'],
        authority: 'MESUPRES',
        foundedYear: 1990,
        legalStatus: 'Institut Privé',
        teachingType: ['Présentiel', 'Learning by doing'],
        programs: [
            {
                id: 10,
                name: 'Licence en Marketing et Communication',
                level: 'Licence',
                duration: '3 ans',
                diploma: 'Licence',
                careerProspects: ['Chef de produit', 'Community Manager', 'Responsable Com'],
                requiresLogin: true
            },
            {
                id: 11,
                name: 'Master en Management International',
                level: 'Master',
                duration: '2 ans',
                diploma: 'Master',
                careerProspects: ['Manager International', 'Consultant', 'Entrepreneur'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat',
            criteria: ['Concours (GAMBIT)', 'Entretien'],
            requiredDocuments: ['Dossier complet'],
            importantDates: [{ label: 'Concours', date: 'Toute l\'année (plusieurs sessions)' }]
        },
        enrollmentSteps: ['Concours', 'Entretien', 'Inscription'],
        academicCalendar: { registrationPeriod: 'Continue', deadline: 'Octobre', startDate: 'Novembre' },
        gallery: [],
        highlights: ['ISO 9001', 'Partenariats France', 'Incubateur'],
        stats: { successRate: 88, studentsCount: 1800, teachersCount: 100 },
        faq: [],
        email: 'contact@iscam.mg',
        website: 'http://www.iscam.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: false },
        rating: 4.6,
        reviewCount: 350,
        reviewsDistribution: { 5: 250, 4: 90, 3: 10, 2: 0, 1: 0 }
    },

    // 6. IST ANTANANARIVO
    {
        id: 6,
        name: 'IST Antananarivo',
        category: 'Institut',
        description: 'Institut Supérieur de Technologie. La voie professionnelle par excellence.',
        phone: '+261 20 22 282 99',
        imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
        logo: '/assets/logos/ist.jpg',
        type: 'Public',
        levels: ['DTS', 'DTSS', 'Licence Pro', 'Master Pro'],
        specialty: 'Génie Civil, Industriel, Maintenance',
        address: 'Ampasampito, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ampasampito, Antananarivo',
            coordinates: { lat: -18.900, lng: 47.550 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'IST-T offre des formations techniques et professionnelles courtes et longues. Il est reconnu pour l\'adéquation de ses formations avec les besoins du marché du travail, notamment en génie civil, génie industriel et management.',
        history: 'Créé pour répondre au besoin de techniciens supérieurs qualifiés.',
        mission: 'Formation technologique et professionnelle',
        vision: 'Excellence technologique',
        values: ['Savoir-faire', 'Professionnalisme'],
        authority: 'MESUPRES',
        foundedYear: 1989,
        legalStatus: 'Etablissement Public',
        teachingType: ['Présentiel', 'Ateliers'],
        programs: [
            {
                id: 12,
                name: 'DTS Génie Mécanique',
                level: 'DTS (Bac+2)',
                duration: '2 ans',
                diploma: 'Diplôme de Technicien Supérieur',
                careerProspects: ['Chef d\'atelier', 'Technicien de maintenance'],
                requiresLogin: true
            },
            {
                id: 13,
                name: 'Licence Pro Génie Civil',
                level: 'Licence Pro',
                duration: '1 an (après DTS)',
                diploma: 'Licence Professionnelle',
                careerProspects: ['Conducteur de travaux', 'Dessinateur projeteur'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Bac',
            criteria: ['Concours / Dossier'],
            requiredDocuments: ['Bac'],
            importantDates: [{ label: 'Concours', date: 'Octobre' }]
        },
        enrollmentSteps: ['Concours', 'Inscription'],
        academicCalendar: { registrationPeriod: 'Août - Octobre', deadline: 'Octobre', startDate: 'Novembre' },
        gallery: [],
        highlights: ['Insertion rapide', 'Ateliers pratiques'],
        stats: { successRate: 80, studentsCount: 3000, teachersCount: 200 },
        faq: [],
        email: 'ist@ist-tana.mg',
        website: 'http://www.ist-tana.mg',
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: true },
        rating: 4.4,
        reviewCount: 280,
        reviewsDistribution: { 5: 150, 4: 100, 3: 30, 2: 0, 1: 0 }
    },

    // 7. CNTEMAD
    {
        id: 7,
        name: 'CNTEMAD',
        category: 'Institut',
        description: 'Leader de l\'enseignement à distance à Madagascar.',
        phone: '+261 20 22 263 76',
        imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
        logo: '/assets/logos/cntemad.png',
        type: 'Public',
        levels: ['Licence', 'Master'],
        specialty: 'Droit, Gestion, Communication (À distance)',
        address: '67ha, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo (Siège)',
            region: 'Analamanga',
            address: '67ha, Antananarivo',
            coordinates: { lat: -18.910, lng: 47.510 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'Le Centre National de Télé-Enseignement de Madagascar permet à des milliers d\'étudiants dans tout le pays d\'accéder à l\'enseignement supérieur. Il propose des formations en Droit, Gestion, Communication et Informatique via des cours par correspondance et en ligne.',
        history: 'Pionnier de l\'éducation à distance depuis plus de 25 ans.',
        mission: 'Démocratiser l\'accès à l\'enseignement supérieur',
        vision: 'Éducation pour tous, partout',
        values: ['Accessibilité', 'Autonomie'],
        authority: 'MESUPRES',
        foundedYear: 1992,
        legalStatus: 'Etablissement Public',
        teachingType: ['Hybride', 'À distance', 'Regroupements présentiels'],
        programs: [
            {
                id: 14,
                name: 'Licence en Droit',
                level: 'Licence',
                duration: '3 ans',
                diploma: 'Licence',
                careerProspects: ['Juriste', 'Administration publique'],
                requiresLogin: true
            },
            {
                id: 15,
                name: 'Master en Management',
                level: 'Master',
                duration: '2 ans',
                diploma: 'Master',
                careerProspects: ['Manager', 'Entrepreneur'],
                requiresLogin: true
            }
        ],
        admissionRequirements: {
            minimumLevel: 'Bac',
            criteria: ['Dossier'],
            requiredDocuments: ['Bac certifié'],
            importantDates: [{ label: 'Inscriptions', date: 'Toute l\'année' }]
        },
        enrollmentSteps: ['Achat dossier', 'Dépôt', 'Paiement'],
        academicCalendar: { registrationPeriod: 'Janvier - Mars', deadline: 'Mars', startDate: 'Avril' },
        gallery: [],
        highlights: ['Présent dans toutes les régions', 'Flexibilité'],
        stats: { successRate: 60, studentsCount: 15000, teachersCount: 300 },
        faq: [],
        email: 'info@cntemad.mg',
        website: 'http://www.cntemad.mg',
        features: { wifi: false, cafeteria: false, library: true, housing: false, sports: false, health: false },
        rating: 4.0,
        reviewCount: 500,
        reviewsDistribution: { 5: 100, 4: 200, 3: 150, 2: 30, 1: 20 }
    },

    // 8. ESCAME
    {
        id: 8,
        name: 'ESCAME',
        category: 'Ecole',
        description: 'Ecole Supérieure de Commerce, d\'Administration et de Management des Entreprises.',
        phone: '+261 34 00 000 00',
        imageUrl: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800&q=80',
        logo: '/assets/logos/escame.jpg',
        type: 'Privé',
        levels: ['Licence', 'Master'],
        specialty: 'Tourisme, Hôtellerie, Aviation',
        address: 'Antanimena, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Antanimena, Antananarivo',
            coordinates: { lat: -18.902, lng: 47.525 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'ESCAME offre des formations professionnalisantes en aviation civile, tourisme, hôtellerie et gestion.',
        history: 'Connue pour ses formations spécialisées en tourisme et transport aérien.',
        mission: 'Former les professionnels du service et du transport',
        vision: 'Leader en tourisme et aviation',
        values: ['Accueil', 'Service', 'Rigueur'],
        authority: 'MESUPRES',
        foundedYear: 1998,
        legalStatus: 'Privé',
        teachingType: ['Présentiel'],
        programs: [],
        admissionRequirements: { minimumLevel: 'Bac', criteria: [], requiredDocuments: [], importantDates: [] },
        enrollmentSteps: [],
        academicCalendar: { registrationPeriod: '', deadline: '', startDate: '' },
        gallery: [],
        highlights: ['Partenariat compagnies aériennes'],
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: false, health: false },
        rating: 4.2,
        reviewCount: 120,
        email: 'contact@escame.mg',
        faq: []
    },

    // 9. UNIVERSITÉ DE FIANARANTSOA
    {
        id: 9,
        name: 'Université de Fianarantsoa',
        category: 'Université',
        description: 'Pôle universitaire majeur du sud des hautes terres.',
        phone: '+261 20 75 000 00',
        imageUrl: 'https://images.unsplash.com/photo-1592280771884-1cd5826af18e?w=800&q=80',
        logo: '/assets/logos/univ-fianar.jpg',
        type: 'Public',
        levels: ['Licence', 'Master', 'Doctorat'],
        specialty: 'Informatique, Droit, Sciences',
        address: 'Andrainjato, Fianarantsoa',
        city: 'Fianarantsoa',
        location: {
            city: 'Fianarantsoa',
            region: 'Haute Matsiatra',
            address: 'Andrainjato, Fianarantsoa',
            coordinates: { lat: -21.450, lng: 47.090 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Université de Fianarantsoa est réputée pour ses filières scientifiques, notamment en Informatique (via l\'ENI) et en Droit.',
        history: 'Une des 6 universités publiques historiques.',
        mission: 'Enseignement et Recherche',
        vision: 'Développement régional',
        values: ['Savoir', 'Progrès'],
        authority: 'MESUPRES',
        foundedYear: 1977,
        legalStatus: 'Etablissement Public',
        teachingType: ['Présentiel'],
        programs: [],
        admissionRequirements: { minimumLevel: 'Bac', criteria: [], requiredDocuments: [], importantDates: [] },
        enrollmentSteps: [],
        academicCalendar: { registrationPeriod: '', deadline: '', startDate: '' },
        gallery: [],
        highlights: ['Campus vaste', 'Vie étudiante dynamique'],
        features: { wifi: true, cafeteria: true, library: true, housing: true, sports: true, health: true },
        rating: 4.4,
        reviewCount: 600,
        email: 'presidence@univ-fianar.mg',
        faq: []
    },

    // 10. UNIVERSITÉ DE TOAMASINA
    {
        id: 10,
        name: 'Université de Toamasina',
        category: 'Université',
        description: 'L\'université de la côte Est.',
        phone: '+261 20 53 000 00',
        imageUrl: 'https://images.unsplash.com/photo-1555538993-64119821fa3a?w=800&q=80',
        logo: '/assets/logos/univ-tamatave.jpg',
        type: 'Public',
        levels: ['Licence', 'Master', 'Doctorat'],
        specialty: 'Gestion, Économie, Lettres',
        address: 'Barikadimy, Toamasina',
        city: 'Toamasina',
        location: {
            city: 'Toamasina',
            region: 'Atsinanana',
            address: 'Barikadimy, Toamasina',
            coordinates: { lat: -18.150, lng: 49.400 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'Située dans la capitale économique, elle est forte en Gestion, Économie et Lettres.',
        history: '',
        mission: '',
        vision: '',
        values: [],
        authority: 'MESUPRES',
        foundedYear: 1977,
        legalStatus: 'Public',
        teachingType: ['Présentiel'],
        programs: [],
        admissionRequirements: { minimumLevel: '', criteria: [], requiredDocuments: [], importantDates: [] },
        enrollmentSteps: [],
        academicCalendar: { registrationPeriod: '', deadline: '', startDate: '' },
        gallery: [],
        highlights: [],
        features: { wifi: true, cafeteria: true, library: true, housing: true, sports: true, health: true },
        rating: 4.3,
        reviewCount: 500,
        email: 'contact@univ-toamasina.mg',
        faq: []
    },

    // 11. ACEEM
    {
        id: 11,
        name: 'Université ACEEM',
        category: 'Université',
        description: 'Action pour la Culture, l\'Enseignement, l\'Education à Madagascar.',
        phone: '+261 20 22 000 00',
        imageUrl: 'https://images.unsplash.com/photo-1510531704581-5b2870972060?w=800&q=80',
        logo: '/assets/logos/aceem.jpg',
        type: 'Privé',
        levels: ['Licence', 'Master'],
        specialty: 'Droit, Gestion, Communication',
        address: 'Manakambahiny, Antananarivo',
        city: 'Antananarivo',
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Manakambahiny, Antananarivo',
            coordinates: { lat: -18.920, lng: 47.540 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Université ACEEM est un acteur majeur de l\'enseignement supérieur privé, connue pour ses filières en Droit, Gestion et Communication.',
        history: 'Issue de l\'association ACEEM.',
        mission: 'Education de qualité',
        vision: '',
        values: [],
        authority: 'MESUPRES',
        foundedYear: 1995,
        legalStatus: 'Privé',
        teachingType: ['Présentiel'],
        programs: [],
        admissionRequirements: { minimumLevel: '', criteria: [], requiredDocuments: [], importantDates: [] },
        enrollmentSteps: [],
        academicCalendar: { registrationPeriod: '', deadline: '', startDate: '' },
        gallery: [],
        highlights: ['Radio universitaire', 'Clubs dynamiques'],
        features: { wifi: true, cafeteria: true, library: true, housing: false, sports: true, health: true },
        rating: 4.1,
        reviewCount: 300,
        email: 'contact@aceem.mg',
        faq: []
    }
];
