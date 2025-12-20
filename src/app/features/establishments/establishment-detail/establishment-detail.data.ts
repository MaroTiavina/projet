import { EstablishmentDetail } from '../../../core/models/establishment.model';

export const MOCK_ESTABLISHMENTS: EstablishmentDetail[] = [
    // 1. UNIVERSITÉ D'ANTANANARIVO
    {
        id: 1,
        name: 'Université d\'Antananarivo',
        category: 'Université',
        description: 'La plus ancienne et prestigieuse université de Madagascar',
        phone: '+261 20 22 227 32',
        imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
        logo: '/assets/logos/univ-tana.jpg',
        type: 'Public',
        levels: ['Licence', 'Master', 'Doctorat'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ankatso, 101 Antananarivo',
            coordinates: { lat: -18.913527823157143, lng: 47.551876416883765 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'Université d\'Antananarivo est la plus grande et la plus ancienne université de Madagascar. Elle offre une formation de qualité dans de nombreux domaines académiques et scientifiques, formant l\'élite intellectuelle malgache depuis plus de 60 ans.',
        history: 'Fondée en 1961, l\'Université d\'Antananarivo est née de la fusion de plusieurs établissements d\'enseignement supérieur coloniaux. Elle a formé la majorité des cadres malgaches depuis l\'indépendance et continue de jouer un rôle central dans le développement du pays.',
        mission: 'Former des cadres compétents et éthiques pour le développement durable de Madagascar',
        vision: 'Devenir une université d\'excellence reconnue au niveau international et contributrice au rayonnement scientifique africain',
        values: ['Excellence académique', 'Intégrité', 'Innovation', 'Service à la nation', 'Équité'],
        authority: 'Ministère de l\'Enseignement Supérieur et de la Recherche Scientifique (MESUPRES)',
        foundedYear: 1961,
        legalStatus: 'Établissement Public à Caractère Scientifique et Culturel (EPSC)',
        teachingType: ['Présentiel', 'Cours magistraux', 'Travaux dirigés', 'Travaux pratiques'],
        programs: [
            { id: 1, name: 'Licence en Droit', level: 'Licence (L3)', duration: '3 ans', diploma: 'Licence en Droit', description: 'Formation juridique complète couvrant le droit civil, pénal, administratif et constitutionnel', requiresLogin: true },
            { id: 2, name: 'Master en Sciences Économiques', level: 'Master (M2)', duration: '2 ans', diploma: 'Master en Sciences Économiques', description: 'Spécialisation en économie du développement', requiresLogin: true },
            { id: 3, name: 'Doctorat en Médecine', level: 'Doctorat', duration: '7 ans', diploma: 'Docteur en Médecine', description: 'Formation médicale complète avec stages hospitaliers', requiresLogin: true },
            { id: 4, name: 'Licence en Lettres Modernes', level: 'Licence (L3)', duration: '3 ans', diploma: 'Licence en Lettres', requiresLogin: true },
            { id: 5, name: 'Master en Gestion', level: 'Master (M2)', duration: '2 ans', diploma: 'Master en Management', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat série A, C, D ou équivalent',
            criteria: ['Réussite au Baccalauréat avec mention', 'Dossier complet et conforme', 'Test d\'entrée pour certaines filières (Médecine, Droit)', 'Entretien de motivation'],
            requiredDocuments: ['Acte de naissance', 'Certificat de résidence', 'Diplôme de Baccalauréat certifié', '4 Photos d\'identité', 'Certificat médical', 'Bulletin de notes du Bac'],
            importantDates: [
                { label: 'Ouverture des inscriptions', date: '1er Août 2025' },
                { label: 'Clôture des inscriptions', date: '15 Septembre 2025' },
                { label: 'Tests d\'entrée', date: '20-25 Septembre 2025' },
                { label: 'Publication des résultats', date: '30 Septembre 2025' }
            ]
        },
        enrollmentSteps: [
            'Créer un compte sur la plateforme d\'inscription en ligne',
            'Choisir la formation et la faculté souhaitées',
            'Télécharger et remplir le dossier d\'inscription',
            'Payer les frais d\'inscription (via mobile money ou banque)',
            'Soumettre le dossier en ligne',
            'Suivre le statut de votre candidature en temps réel',
            'Recevoir la confirmation et le calendrier d\'intégration'
        ],
        academicCalendar: {
            registrationPeriod: '1er Août - 15 Septembre 2025',
            deadline: '15 Septembre 2025 à 17h00',
            startDate: '1er Octobre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80', caption: 'Campus principal - Vue aérienne' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80', caption: 'Bibliothèque universitaire - 100,000+ ouvrages' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80', caption: 'Laboratoire de sciences modernes' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80', caption: 'Amphithéâtre principal - 500 places' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', caption: 'Vie étudiante dynamique' }
        ],
        highlights: [
            '15,000+ étudiants actifs',
            'Plus de 60 ans d\'excellence académique',
            'Diplômes reconnus internationalement (Bologne)',
            'Corps enseignant qualifié (300+ enseignants-chercheurs)',
            'Partenariats avec 50+ universités étrangères',
            'Bibliothèque avec 100,000+ ouvrages',
            '12 facultés et instituts spécialisés',
            'Programmes de recherche actifs'
        ],
        stats: { successRate: 78, studentsCount: 15000, teachersCount: 300 },
        faq: [
            { question: 'L\'université est-elle reconnue par l\'État malgache?', answer: 'Oui, l\'Université d\'Antananarivo est un établissement public sous tutelle directe du Ministère de l\'Enseignement Supérieur et de la Recherche Scientifique. Tous nos diplômes sont reconnus par l\'État.' },
            { question: 'Peut-on s\'inscrire entièrement en ligne?', answer: 'Oui, la pré-inscription se fait en ligne. Cependant, un passage au campus est nécessaire pour la validation finale du dossier et le retrait de la carte d\'étudiant.' },
            { question: 'Y a-t-il des bourses disponibles pour les étudiants?', answer: 'Oui, plusieurs programmes de bourses sont disponibles : bourses d\'excellence, bourses sociales, et bourses de recherche. Consultez le service des affaires estudiantines après votre admission.' },
            { question: 'Quels sont les frais de scolarité?', answer: 'Les frais varient selon la faculté. Pour une licence, comptez entre 50,000 et 150,000 Ariary par an. Des facilités de paiement sont disponibles.' },
            { question: 'L\'université propose-t-elle des logements étudiants?', answer: 'Oui, des cités universitaires sont disponibles mais les places sont limitées. La priorité est donnée aux étudiants venant des provinces éloignées.' }
        ],
        email: 'contact@univ-antananarivo.mg',
        website: 'https://www.univ-antananarivo.mg',
        socialMedia: { facebook: 'https://facebook.com/UnivAntananarivo', linkedin: 'https://linkedin.com/school/universite-antananarivo' }
    },

    // 2. ISPM
    {
        id: 2,
        name: 'Institut Supérieur Polytechnique de Madagascar (ISPM)',
        category: 'Institut',
        description: 'Formation d\'excellence en ingénierie et technologies',
        phone: '+261 34 05 123 45',
        imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        logo: '/assets/logos/ispm.png',
        type: 'Privé',
        levels: ['Licence', 'Master', 'Ingénieur'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Lot II C 66 Ambatoroka, Antananarivo 101',
            coordinates: { lat: -18.916220795369462, lng: 47.56700192392342 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'ISPM forme des ingénieurs et techniciens supérieurs dans les domaines du génie civil, électrique, informatique et télécommunications. Reconnu pour son excellence, l\'institut combine théorie académique et pratique professionnelle.',
        history: 'Créé en 1991 par des ingénieurs malgaches diplômés de grandes écoles françaises, l\'ISPM a été le premier institut privé d\'ingénierie à Madagascar. En 30 ans, il a formé plus de 5,000 ingénieurs qui occupent des postes clés dans le secteur public et privé.',
        mission: 'Former des ingénieurs compétents, innovants et responsables pour répondre aux besoins du développement technologique de Madagascar',
        vision: 'Être l\'institut de référence en Afrique de l\'Est pour la formation d\'ingénieurs',
        values: ['Excellence technique', 'Innovation', 'Éthique professionnelle', 'Esprit d\'équipe', 'Développement durable'],
        authority: 'Ministère de l\'Enseignement Supérieur (Agrément privé)',
        foundedYear: 1991,
        legalStatus: 'Institut Privé d\'Enseignement Supérieur Agréé',
        teachingType: ['Présentiel', 'Projets pratiques', 'Stages en entreprise', 'Travaux de laboratoire'],
        programs: [
            { id: 6, name: 'Ingénieur Génie Civil', level: 'Ingénieur (Bac+5)', duration: '5 ans', diploma: 'Diplôme d\'Ingénieur', description: 'Formation en construction, BTP et infrastructures', requiresLogin: true },
            { id: 7, name: 'Ingénieur en Informatique', level: 'Ingénieur (Bac+5)', duration: '5 ans', diploma: 'Diplôme d\'Ingénieur', description: 'Développement logiciel, IA, cybersécurité', requiresLogin: true },
            { id: 8, name: 'Ingénieur Télécommunications', level: 'Ingénieur (Bac+5)', duration: '5 ans', diploma: 'Diplôme d\'Ingénieur', description: 'Réseaux, 5G, systèmes embarqués', requiresLogin: true },
            { id: 9, name: 'Licence Professionnelle en Électronique', level: 'Licence Pro', duration: '3 ans', diploma: 'Licence Professionnelle', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat série C ou D avec mention',
            criteria: ['Bac C ou D avec moyenne ≥ 12/20', 'Test d\'entrée en mathématiques et physique', 'Entretien de motivation', 'Dossier académique complet'],
            requiredDocuments: ['Acte de naissance', 'Diplôme du Bac certifié', 'Relevés de notes Première et Terminale', 'Photos d\'identité', 'Certificat médical', 'Lettre de motivation'],
            importantDates: [
                { label: 'Inscriptions', date: '15 Juillet - 31 Août 2025' },
                { label: 'Concours d\'entrée', date: '5 Septembre 2025' },
                { label: 'Résultats', date: '10 Septembre 2025' },
                { label: 'Rentrée', date: '15 Septembre 2025' }
            ]
        },
        enrollmentSteps: [
            'S\'inscrire au concours d\'entrée en ligne',
            'Payer les frais de concours (50,000 Ar)',
            'Télécharger la convocation',
            'Passer le test écrit et l\'entretien',
            'Consulter les résultats en ligne',
            'Finaliser l\'inscription si admis',
            'Payer les frais de scolarité du 1er semestre'
        ],
        academicCalendar: {
            registrationPeriod: '15 Juillet - 31 Août 2025',
            deadline: '31 Août 2025',
            startDate: '15 Septembre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1581094794320-c91bed7deb28?w=1200&q=80', caption: 'Laboratoires modernes équipés' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=1200&q=80', caption: 'Salle informatique - 100 postes' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80', caption: 'Atelier génie civil' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80', caption: 'Promotion d\'ingénieurs 2024' }
        ],
        highlights: [
            'Taux d\'insertion professionnelle de 95%',
            'Partenariats avec 20+ entreprises',
            'Équipements de pointe',
            'Stages obligatoires en entreprise',
            'Anciens élèves dans 15+ pays',
            'Double diplôme possible avec universités françaises',
            'Incubateur de startups intégré'
        ],
        stats: { successRate: 85, studentsCount: 1200, teachersCount: 60 },
        faq: [
            { question: 'Les diplômes ISPM sont-ils reconnus?', answer: 'Oui, l\'ISPM est agréé par le MESUPRES. Nos diplômes d\'ingénieur sont équivalents aux diplômes Bac+5 et reconnus sur le marché national et international.' },
            { question: 'Quel est le coût de la formation?', answer: 'Les frais de scolarité sont d\'environ 1,500,000 Ar par an. Des facilités de paiement (3 tranches) et des bourses au mérite sont disponibles.' },
            { question: 'Y a-t-il des stages en entreprise?', answer: 'Oui, les stages sont obligatoires : stage ouvrier en 2ème année, stage technicien en 3ème année, et stage ingénieur de 6 mois en 5ème année.' },
            { question: 'Peut-on étudier à l\'étranger?', answer: 'Oui, nous avons des accords de double diplôme avec des écoles d\'ingénieurs en France. Les meilleurs étudiants peuvent partir en 4ème ou 5ème année.' }
        ],
        email: 'admission@ispm.mg',
        website: 'https://www.ispm.mg',
        socialMedia: { facebook: 'https://facebook.com/ISPMMadagascar', linkedin: 'https://linkedin.com/school/ispm' }
    },

    // 3. ESMIA
    {
        id: 3,
        name: 'ESMIA - École Supérieure de Management et d\'Innovation',
        category: 'Ecole',
        description: 'Excellence en management et administration des affaires',
        phone: '+261 20 22 456 78',
        imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
        logo: '/assets/logos/esmia.jpg',
        type: 'Privé',
        levels: ['Licence', 'Master', 'MBA'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ankorondrano, Antananarivo 101',
            coordinates: { lat: -18.89656737269687, lng: 47.51726605090552 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'ESMIA est une école de commerce reconnue, formant les futurs leaders du business à Madagascar. Programmes accrédités, corps professoral expérimenté et liens étroits avec le monde professionnel.',
        history: 'Fondée en 2005 par un consortium d\'entrepreneurs malgaches, l\'ESMIA a rapidement gagné sa place parmi les meilleures business schools de l\'océan Indien. L\'école compte aujourd\'hui plus de 3,000 diplômés occupant des postes de direction.',
        mission: 'Former des managers éthiques, innovants et performants capables de relever les défis du monde des affaires moderne',
        vision: 'Devenir la business school de référence dans l\'océan Indien',
        values: ['Leadership', 'Intégrité', 'Innovation', 'Excellence', 'Responsabilité sociétale'],
        authority: 'Ministère de l\'Enseignement Supérieur (Agrément privé)',
        foundedYear: 2005,
        legalStatus: 'École Privée Agréée',
        teachingType: ['Présentiel', 'Études de cas', 'Projets d\'entreprise', 'Séminaires professionnels'],
        programs: [
            { id: 10, name: 'Licence en Management', level: 'Licence (L3)', duration: '3 ans', diploma: 'Licence en Management', description: 'Formation généraliste en gestion', requiresLogin: true },
            { id: 11, name: 'Master Marketing Digital', level: 'Master (M2)', duration: '2 ans', diploma: 'Master Marketing', description: 'Spécialisation e-commerce et stratégies digitales', requiresLogin: true },
            { id: 12, name: 'MBA Executive', level: 'MBA', duration: '18 mois', diploma: 'MBA', description: 'Pour professionnels avec 5+ ans d\'expérience', requiresLogin: true },
            { id: 13, name: 'Master Finance d\'Entreprise', level: 'Master (M2)', duration: '2 ans', diploma: 'Master Finance', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat toutes séries',
            criteria: ['Baccalauréat avec moyenne ≥ 10/20', 'Test de culture générale', 'Test d\'anglais', 'Entretien individuel'],
            requiredDocuments: ['Acte de naissance', 'Diplôme du Bac', 'Relevés de notes', 'Photos', 'CV et lettre de motivation', 'Certificat de travail (pour MBA)'],
            importantDates: [
                { label: 'Inscriptions', date: '1er Juillet - 15 Septembre 2025' },
                { label: 'Tests d\'admission', date: 'Chaque samedi de juillet-août' },
                { label: 'Rentrée officielle', date: '20 Septembre 2025' }
            ]
        },
        enrollmentSteps: [
            'Pré-inscription en ligne sur notre portail',
            'Passer les tests d\'admission',
            'Entretien de motivation',
            'Recevoir la décision d\'admission',
            'Finaliser l\'inscription administrative',
            'Payer la première tranche',
            'Participer à la semaine d\'intégration'
        ],
        academicCalendar: {
            registrationPeriod: '1er Juillet - 15 Septembre 2025',
            deadline: '15 Septembre 2025',
            startDate: '20 Septembre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80', caption: 'Campus moderne et connecté' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80', caption: 'Amphithéâtre équipé' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&q=80', caption: 'Bibliothèque d\'affaires' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80', caption: 'Conférence avec entrepreneurs' }
        ],
        highlights: [
            '92% d\'employabilité à 6 mois',
            'Réseau de 3,000+ alumni',
            'Partenariats avec 50+ entreprises',
            'Programmes internationaux',
            'Incubateur d\'entreprises',
            'Cours en anglais disponibles',
            'Double diplôme avec écoles européennes'
        ],
        stats: { successRate: 88, studentsCount: 800, teachersCount: 45 },
        faq: [
            { question: 'L\'ESMIA est-elle reconnue?', answer: 'Oui, l\'ESMIA est agréée par le MESUPRES et nos diplômes sont reconnus nationalement et internationalement.' },
            { question: 'Quels sont les frais de scolarité?', answer: 'Pour une licence: 1,800,000 Ar/an. Pour un master: 2,200,000 Ar/an. MBA: 3,500,000 Ar total. Paiement échelonné possible.' },
            { question: 'Y a-t-il des cours en anglais?', answer: 'Oui, plusieurs modules sont dispensés en anglais et nous proposons un parcours bilingue français-anglais.' },
            { question: 'L\'école aide-t-elle à trouver un stage?', answer: 'Oui, notre service carrière accompagne tous les étudiants dans la recherche de stages et d\'emplois.' }
        ],
        email: 'contact@esmia.mg',
        website: 'https://www.esmia.mg',
        socialMedia: { facebook: 'https://facebook.com/ESMIAMadagascar', linkedin: 'https://linkedin.com/school/esmia' }
    },

    // 4. ENI
    {
        id: 4,
        name: 'ENI - École Nationale d\'Informatique',
        category: 'Ecole',
        description: 'Formation d\'excellence en informatique et technologies numériques',
        phone: '+261 20 22 333 44',
        imageUrl: 'https://images.unsplash.com/photo-1581094794320-c91bed7deb28?w=800&q=80',
        logo: '/assets/logos/eni.png',
        type: 'Public',
        levels: ['Licence', 'Master', 'Ingénieur'],
        location: {
            city: 'Fianarantsoa',
            region: 'Haute Matsiatra',
            address: 'Campus Universitaire d\'Andrainjato, Fianarantsoa 301',
            coordinates: { lat: -21.455007743527457, lng: 47.093512597031605 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'L\'ENI est l\'école de référence pour les métiers de l\'informatique à Madagascar. Formation de haut niveau en développement, réseaux, intelligence artificielle et cybersécurité.',
        history: 'Créée en 1992 comme département de l\'Université de Fianarantsoa, l\'ENI est devenue autonome en 2005. Elle a formé des milliers d\'informaticiens qui travaillent aujourd\'hui dans le monde entier.',
        mission: 'Former des informaticiens de haut niveau capables de contribuer à la transformation numérique de Madagascar',
        vision: 'Être le pôle d\'excellence en informatique et sciences du numérique dans l\'océan Indien',
        values: ['Excellence technique', 'Innovation', 'Partage des connaissances', 'Éthique numérique', 'Collaboration'],
        authority: 'Ministère de l\'Enseignement Supérieur et de la Recherche Scientifique',
        foundedYear: 1992,
        legalStatus: 'Établissement Public d\'Enseignement Supérieur',
        teachingType: ['Présentiel', 'Projets pratiques', 'Hackathons', 'E-learning complémentaire'],
        programs: [
            { id: 14, name: 'Ingénieur en Génie Logiciel', level: 'Ingénieur (Bac+5)', duration: '5 ans', diploma: 'Diplôme d\'Ingénieur', description: 'Développement d\'applications web et mobile', requiresLogin: true },
            { id: 15, name: 'Ingénieur en Intelligence Artificielle', level: 'Ingénieur (Bac+5)', duration: '5 ans', diploma: 'Diplôme d\'Ingénieur', description: 'Machine Learning, Deep Learning, Data Science', requiresLogin: true },
            { id: 16, name: 'Master Cybersécurité', level: 'Master (M2)', duration: '2 ans', diploma: 'Master Cybersécurité', description: 'Sécurité des systèmes d\'information', requiresLogin: true },
            { id: 17, name: 'Licence Réseaux et Télécommunications', level: 'Licence (L3)', duration: '3 ans', diploma: 'Licence Pro', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Baccalauréat série C, D ou E',
            criteria: ['Bac C, D ou E avec mention', 'Concours national d\'entrée', 'Bases en algorithmique', 'Test logique et mathématiques'],
            requiredDocuments: ['Acte de naissance', 'Diplôme du Bac', 'Relevés 1ère et Terminale', 'Photos', 'Certificat médical', 'Attestation de réussite au concours'],
            importantDates: [
                { label: 'Inscription au concours', date: '1er Août - 31 Août 2025' },
                { label: 'Concours national', date: '10 Septembre 2025' },
                { label: 'Résultats', date: '20 Septembre 2025' },
                { label: 'Rentrée', date: '1er Octobre 2025' }
            ]
        },
        enrollmentSteps: [
            'S\'inscrire au concours national en ligne',
            'Télécharger la convocation',
            'Passer les épreuves écrites (maths, physique, logique)',
            'Consulter les résultats du concours',
            'Finaliser l\'inscription en ligne si admis',
            'Payer les frais universitaires',
            'Participer à la semaine d\'accueil'
        ],
        academicCalendar: {
            registrationPeriod: '1er - 31 Août 2025',
            deadline: '31 Août 2025',
            startDate: '1er Octobre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=1200&q=80', caption: 'Laboratoires informatiques modernes' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80', caption: 'Data center pédagogique' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80', caption: 'Hackathon inter-écoles 2024' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1592280771884-1cd5826af18e?w=1200&q=80', caption: 'Campus verdoyant à Fianarantsoa' }
        ],
        highlights: [
            'Formation gratuite (école publique)',
            'Taux d\'emploi de 98%',
            'Partenariat avec grandes entreprises tech',
            'Mobilité internationale (Erasmus+)',
            'Laboratoire de recherche en IA',
            'Réseau d\'alumni actif',
            'Participation aux compétitions internationales'
        ],
        stats: { successRate: 90, studentsCount: 600, teachersCount: 40 },
        faq: [
            { question: 'Comment se passe le concours d\'entrée?', answer: 'Le concours est national et très sélectif. Il comporte des épreuves en mathématiques, physique, logique et culture informatique. Environ 15% des candidats sont admis.' },
            { question: 'Quels sont les frais de scolarité?', answer: 'L\'ENI est une école publique, donc la formation est gratuite. Seuls des frais universitaires d\'environ 50,000 Ar/an sont demandés.' },
            { question: 'Y a-t-il des possibilités d\'échange à l\'étranger?', answer: 'Oui, l\'ENI a des partenariats Erasmus+ et des conventions avec des universités françaises, canadiennes et belges.' },
            { question: 'Peut-on travailler pendant les études?', answer: 'De nombreux étudiants font des stages rémunérés et des projets freelance. L\'école encourage l\'entrepreneuriat étudiant.' }
        ],
        email: 'contact@eni.mg',
        website: 'https://www.eni.mg',
        socialMedia: { facebook: 'https://facebook.com/ENIMadagascar', linkedin: 'https://linkedin.com/school/eni-fianarantsoa' }
    },

    // 5. LYCÉE FRANÇAIS DE TANANARIVE
    {
        id: 5,
        name: 'Lycée Français de Tananarive (LFT)',
        category: 'Ecole',
        description: 'Établissement d\'excellence suivant le programme français',
        phone: '+261 20 22 411 96',
        imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
        logo: '/assets/logos/lft.png',
        type: 'Privé',
        levels: ['Seconde', 'Première', 'Terminale'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Ambatobe, Antananarivo 101',
            coordinates: { lat: -18.87820771232342, lng: 47.55848405596836 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'Le Lycée Français de Tananarive est un établissement d\'enseignement homologué par le Ministère français de l\'Éducation. Il suit les programmes officiels français et prépare au Baccalauréat français.',
        history: 'Fondé en 1958, le LFT fait partie du réseau de l\'AEFE (Agence pour l\'Enseignement Français à l\'Étranger). Il accueille des élèves de plus de 30 nationalités et est reconnu pour son excellence académique.',
        mission: 'Offrir une éducation française de qualité dans un environnement multiculturel tout en valorisant la culture malgache',
        vision: 'Être un établissement d\'excellence rayonnant dans l\'océan Indien',
        values: ['Excellence académique', 'Ouverture interculturelle', 'Respect', 'Citoyenneté', 'Esprit critique'],
        authority: 'AEFE (Agence pour l\'Enseignement Français à l\'Étranger)',
        foundedYear: 1958,
        legalStatus: 'Établissement privé homologué',
        teachingType: ['Présentiel', 'Pédagogie active', 'Projets interdisciplinaires', 'Activités parascolaires'],
        programs: [
            { id: 18, name: 'Seconde Générale', level: 'Seconde', duration: '1 an', diploma: 'Passage en Première', description: 'Tronc commun avec choix d\'options', requiresLogin: true },
            { id: 19, name: 'Première Générale', level: 'Première', duration: '1 an', diploma: 'Passage en Terminale', description: 'Choix de 3 spécialités', requiresLogin: true },
            { id: 20, name: 'Terminale Générale', level: 'Terminale', duration: '1 an', diploma: 'Baccalauréat Français', description: '2 spécialités + grand oral', requiresLogin: true },
            { id: 21, name: 'Bac Technologique STMG', level: 'Terminale', duration: '1 an', diploma: 'Bac STMG', description: 'Sciences et Technologies du Management et de la Gestion', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Niveau 3ème validé',
            criteria: ['Dossier scolaire avec bons résultats', 'Niveau de français suffisant', 'Entretien avec la direction', 'Test de positionnement'],
            requiredDocuments: ['Acte de naissance', 'Bulletins scolaires 2 dernières années', 'Certificat de scolarité', 'Photos', 'Attestation d\'assurance', 'Carnet de santé'],
            importantDates: [
                { label: 'Dépôt des dossiers', date: '1er Mars - 30 Avril 2025' },
                { label: 'Tests et entretiens', date: 'Mai 2025' },
                { label: 'Résultats d\'admission', date: '15 Juin 2025' },
                { label: 'Rentrée scolaire', date: '1er Septembre 2025' }
            ]
        },
        enrollmentSteps: [
            'Retirer le dossier d\'inscription',
            'Remplir et compléter le dossier',
            'Passer le test de positionnement',
            'Entretien avec la direction',
            'Attendre la décision d\'admission',
            'Payer les frais de scolarité',
            'Participer à la journée d\'accueil'
        ],
        academicCalendar: {
            registrationPeriod: '1er Mars - 30 Avril 2025',
            deadline: '30 Avril 2025',
            startDate: '1er Septembre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80', caption: 'Campus moderne - Vue principale' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80', caption: 'Salles de classe équipées' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1200&q=80', caption: 'Laboratoire de sciences' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', caption: 'Cour de récréation et espaces verts' }
        ],
        highlights: [
            'Homologation AEFE',
            'Taux de réussite au Bac: 98%',
            'Professeurs certifiés français',
            'Programme français complet',
            'Activités sportives et culturelles',
            'CDI avec 15,000+ ouvrages',
            'Équipements numériques modernes'
        ],
        stats: { successRate: 98, studentsCount: 650, teachersCount: 45 },
        faq: [
            { question: 'Le lycée est-il reconnu en France?', answer: 'Oui, le LFT est homologué par le Ministère français de l\'Éducation. Le Baccalauréat obtenu est le même qu\'en France.' },
            { question: 'Faut-il être français pour s\'inscrire?', answer: 'Non, le lycée accueille toutes les nationalités. Environ 40% des élèves sont malgaches.' },
            { question: 'Quels sont les frais de scolarité?', answer: 'Les frais sont d\'environ 4,500,000 à 5,500,000 Ar par an selon le niveau. Des bourses sont disponibles sur critères sociaux.' },
            { question: 'Y a-t-il un transport scolaire?', answer: 'Oui, plusieurs lignes de bus couvrent Antananarivo. Le service est payant.' }
        ],
        email: 'contact@lft.mg',
        website: 'https://www.eft.mg',
        socialMedia: { facebook: 'https://facebook.com/LFTMadagascar' }
    },

    // 6. COLLÈGE SAINT MICHEL
    {
        id: 6,
        name: 'Collège Saint Michel',
        category: 'Ecole',
        description: 'Institution catholique historique formant les élites malgaches depuis 1933',
        phone: '+261 20 22 209 88',
        imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
        logo: '/assets/logos/stmichel.png',
        type: 'Privé',
        levels: ['6ème', '5ème', '4ème', '3ème'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Amparibe, Antananarivo 101',
            coordinates: { lat: -18.915037139031522, lng: 47.52478029508706 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'Le Collège Saint Michel est une institution catholique de référence à Madagascar. Fondé en 1933 par les Jésuites, il offre une éducation complète alliant excellence académique et formation humaine.',
        history: 'Depuis 1933, le Collège Saint Michel forme les jeunes malgaches dans la tradition jésuite. De nombreux leaders politiques, économiques et intellectuels du pays sont passés par ses bancs.',
        mission: 'Former des hommes et des femmes pour les autres, compétents, conscients et compatissants',
        vision: 'Être une école d\'excellence au service de la jeunesse malgache',
        values: ['Foi et service', 'Excellence', 'Justice sociale', 'Solidarité', 'Intégrité'],
        authority: 'Ministère de l\'Éducation Nationale (Privé confessionnel)',
        foundedYear: 1933,
        legalStatus: 'Établissement privé confessionnel',
        teachingType: ['Présentiel', 'Pédagogie différenciée', 'Accompagnement personnalisé', 'Activités pastorales'],
        programs: [
            { id: 22, name: '6ème', level: 'Collège 1ère année', duration: '1 an', diploma: 'Passage en 5ème', description: 'Cycle d\'adaptation', requiresLogin: true },
            { id: 23, name: '5ème - 4ème', level: 'Collège Cycle Central', duration: '2 ans', diploma: 'Passage en 3ème', description: 'Approfondissement des connaissances', requiresLogin: true },
            { id: 24, name: '3ème', level: 'Collège 4ème année', duration: '1 an', diploma: 'Diplôme National du Brevet (DNB)', description: 'Préparation au lycée', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Niveau CM2 validé',
            criteria: ['Dossier scolaire complet', 'Entretien avec l\'élève et les parents', 'Test d\'évaluation', 'Adhésion au projet éducatif'],
            requiredDocuments: ['Acte de naissance et baptême (si catholique)', 'Bulletins scolaires CM1-CM2', 'Certificat de scolarité', '4 Photos', 'Carnet de santé', 'Fiche d\'inscription'],
            importantDates: [
                { label: 'Retrait dossiers', date: '1er Février 2025' },
                { label: 'Dépôt dossiers', date: 'Jusqu\'au 15 Mars 2025' },
                { label: 'Tests et entretiens', date: 'Avril 2025' },
                { label: 'Rentrée', date: '15 Septembre 2025' }
            ]
        },
        enrollmentSteps: [
            'Retirer le dossier d\'inscription au secrétariat',
            'Compléter le dossier avec pièces justificatives',
            'Déposer le dossier avant la date limite',
            'Passer le test d\'évaluation',
            'Participer à l\'entretien de famille',
            'Recevoir la décision du conseil d\'admission',
            'Finaliser l\'inscription et régler les frais'
        ],
        academicCalendar: {
            registrationPeriod: '1er Février - 15 Mars 2025',
            deadline: '15 Mars 2025',
            startDate: '15 Septembre 2025'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80', caption: 'Façade historique du collège' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80', caption: 'Salles de classe lumineuses' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80', caption: 'Cour intérieure et chapelle' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', caption: 'Activités sportives' }
        ],
        highlights: [
            '90+ ans d\'histoire et de tradition',
            'Taux de réussite au BEPC: 95%',
            'Accompagnement personnalisé',
            'Formation humaine et spirituelle',
            'Activités culturelles riches',
            'Infrastructures rénovées',
            'Réseau d\'anciens élèves influent'
        ],
        stats: { successRate: 95, studentsCount: 850, teachersCount: 55 },
        faq: [
            { question: 'Faut-il être catholique pour s\'inscrire?', answer: 'Non, le collège accueille tous les élèves, quelle que soit leur religion. Cependant, tous participent aux temps de réflexion spirituelle.' },
            { question: 'Quels sont les frais de scolarité?', answer: 'Les frais sont d\'environ 2,800,000 Ar par an, incluant les activités et le matériel pédagogique. Des bourses sont possibles.' },
            { question: 'Y a-t-il une cantine?', answer: 'Oui, une cantine propose des repas chauds tous les midis. C\'est un service optionnel payant.' },
            { question: 'Quelles sont les activités proposées?', answer: 'Sports (basket, foot, athlétisme), théâtre, chorale, clubs scientifiques, scoutisme, et engagements caritatifs.' }
        ],
        email: 'secretariat@stmichel.mg',
        website: 'https://www.collegesaintmichel.mg',
        socialMedia: { facebook: 'https://facebook.com/CollegeSaintMichelMadagascar' }
    },

    // 7. NEXTA
    {
        id: 7,
        name: 'NextA - Académie du Numérique',
        category: 'Centre de formation',
        description: 'Incubateur et centre de formation en entrepreneuriat digital',
        phone: '+261 34 00 654 32',
        imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
        logo: '/assets/logos/nexta.png',
        type: 'Privé',
        levels: ['Formation courte', 'Bootcamp', 'Incubation'],
        location: {
            city: 'Antananarivo',
            region: 'Analamanga',
            address: 'Galaxy Andraharo, Antananarivo 101',
            coordinates: { lat: -18.878198737864484, lng: 47.50972825461145 }
        },
        badges: { verified: true, registrationOpen: true },
        fullDescription: 'NextA est un hub d\'innovation et de formation dédié à l\'entrepreneuriat numérique et aux métiers du digital à Madagascar. Formations intensives, incubation de startups et coworking.',
        history: 'Lancé en 2017 par la Compagnie du Bois de l\'Ebène, NextA est devenu le principal accélérateur de startups tech à Madagascar. Plus de 50 startups ont été accompagnées et 2,000+ personnes formées.',
        mission: 'Accélérer la transformation numérique de Madagascar en formant et accompagnant les entrepreneurs et talents tech',
        vision: 'Faire de Madagascar un hub tech de référence dans l\'océan Indien',
        values: ['Innovation', 'Pragmatisme', 'Collaboration', 'Impact', 'Excellence'],
        authority: 'Organisme de formation privé',
        foundedYear: 2017,
        legalStatus: 'Entreprise sociale',
        teachingType: ['Formation intensive', 'Apprentissage par projet', 'Mentorat', 'Learning by doing'],
        programs: [
            { id: 25, name: 'Bootcamp Développement Web', level: 'Formation intensive', duration: '3 mois', diploma: 'Certificat NextA', description: 'HTML, CSS, JavaScript, React, Node.js', requiresLogin: true },
            { id: 26, name: 'Formation Marketing Digital', level: 'Formation courte', duration: '6 semaines', diploma: 'Certificat', description: 'SEO, réseaux sociaux, publicité en ligne', requiresLogin: true },
            { id: 27, name: 'Programme d\'Incubation', level: 'Accompagnement startup', duration: '6 mois', diploma: 'N/A', description: 'Mentorat, financement, développement produit', requiresLogin: true },
            { id: 28, name: 'Data Science & IA', level: 'Formation avancée', duration: '4 mois', diploma: 'Certificat', description: 'Python, Machine Learning, Data Analysis', requiresLogin: true }
        ],
        admissionRequirements: {
            minimumLevel: 'Bac ou équivalent (selon formation)',
            criteria: ['Motivation et projet professionnel clair', 'Test technique (pour formations dev)', 'Entretien individuel', 'Capacité à s\'engager à temps plein'],
            requiredDocuments: ['CV actualisé', 'Lettre de motivation', 'Copie diplôme', 'Photos', 'Justificatif d\'identité'],
            importantDates: [
                { label: 'Candidatures', date: 'Ouvertures tout au long de l\'année' },
                { label: 'Sessions démarrent', date: 'Janvier, Avril, Juillet, Octobre' },
                { label: 'Prochaine session', date: 'Janvier 2026' }
            ]
        },
        enrollmentSteps: [
            'Remplir le formulaire de candidature en ligne',
            'Passer le test technique (si applicable)',
            'Participer à l\'entretien de sélection',
            'Recevoir la décision d\'admission',
            'Payer les frais de formation (facilités possibles)',
            'Rejoindre le groupe de préparation',
            'Démarrer la formation'
        ],
        academicCalendar: {
            registrationPeriod: 'Inscriptions continues',
            deadline: '2 semaines avant chaque session',
            startDate: 'Sessions: Jan, Avr, Juil, Oct'
        },
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80', caption: 'Espace coworking moderne' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80', caption: 'Sessions de formation collaborative' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80', caption: 'Hackathon et événements tech' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80', caption: 'Accompagnement personnalisé' }
        ],
        highlights: [
            '50+ startups incubées',
            '2,000+ personnes formées',
            '85% taux d\'insertion professionnelle',
            'Partenariats avec grandes entreprises tech',
            'Formateurs experts du secteur',
            'Équipement high-tech',
            'Réseau alumni dynamique'
        ],
        stats: { successRate: 85, studentsCount: 400, teachersCount: 25 },
        faq: [
            { question: 'Faut-il avoir des connaissances préalables?', answer: 'Cela dépend de la formation. Les bootcamps dev demandent des bases, mais d\'autres formations sont accessibles aux débutants motivés.' },
            { question: 'Quel est le coût des formations?', answer: 'De 500,000 Ar (formations courtes) à 2,500,000 Ar (bootcamps intensifs). Facilités de paiement et bourses sur dossier.' },
            { question: 'Y a-t-il un placement après la formation?', answer: 'Oui, notre service carrière vous accompagne dans votre recherche d\'emploi ou dans le lancement de votre startup.' },
            { question: 'Peut-on suivre à distance?', answer: 'Certaines formations sont disponibles en mode hybride (présentiel + en ligne), mais les bootcamps sont 100% présentiel.' }
        ],
        email: 'contact@nexta.mg',
        website: 'https://www.nexta.mg',
        socialMedia: { facebook: 'https://facebook.com/NextAMadagascar', linkedin: 'https://linkedin.com/company/nexta' }
    }
];
