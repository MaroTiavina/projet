export interface EstablishmentIdentity {
    officialName: string;
    acronym?: string;
    type: 'Public' | 'Privé';
    level: ('Primaire' | 'Secondaire' | 'Supérieur' | 'Formation professionnelle')[];
}

export interface LegalInformation {
    authNumber: string;
    authority: string; // Autorité de tutelle
    ministry: string;
    regionalDirection?: string;
    creationDate: string;
    legalStatus: 'Public' | 'Privé confessionnel' | 'Privé laïc';
}

export interface ContactInformation {
    address: string;
    region: string;
    city: string;
    district?: string;
    phone: string;
    email: string;
    website?: string;
}

export interface RepresentativeInformation {
    fullName: string;
    function: string; // Directeur, Recteur...
    phone: string;
    email: string;
}

export interface AccountCreation {
    email: string;
    password: string;
    confirmPassword: string;
}

export interface EstablishmentDocuments {
    authorizationFile?: File;
    statuteFile?: File;
    ministerialDecisionFile?: File;
    proofOfAddressFile?: File;
}

export interface PedagogicalInformation {
    description: string;
    mission?: string;
    capacity: number;
    onlineRegistration: boolean;
    registrationStartDate?: string;
    registrationEndDate?: string;
}

export interface EstablishmentRegistrationForm {
    identity: EstablishmentIdentity;
    legal: LegalInformation;
    contact: ContactInformation;
    representative: RepresentativeInformation;
    account: AccountCreation;
    documents: EstablishmentDocuments;
    pedagogical: PedagogicalInformation;
    termsAccepted: boolean;
    declarationHonor: boolean;
}

// --- STUDENT INTERFACES ---

export interface StudentIdentity {
    lastName: string;
    firstName: string;
    birthDate: string;
    gender?: 'M' | 'F' | 'Autre';
    nationality: string;
}

export interface StudentContact {
    address: string;
    region: string;
    city: string;
    phone: string;
    email: string;
}

export interface StudentAcademic {
    currentLevel: string; // Terminale, Licence 1, etc.
    currentClass?: string;
    diplomaPrepared?: string;
    originEstablishment: string;
    currentSchoolYear: string;
    obtainedDiplomas?: {
        type: string;
        year: string;
        series?: string;
        mention?: string;
    }[];
}

export interface StudentOrientation {
    favoriteSubjects: string[];
    interestDomains: string[];
    formationGoal: string; // Objectif de formation
}

export interface ParentInformation {
    fullName: string;
    relationship: string; // Père, Mère, Tuteur
    phone: string;
    email?: string;
}

export interface StudentDocuments {
    birthCertificate?: File;
    reportCards?: File[];
    diplomaFile?: File;
    photo?: File;
}

export interface StudentRegistrationForm {
    identity: StudentIdentity;
    contact: StudentContact;
    academic: StudentAcademic;
    orientation: StudentOrientation;
    parent?: ParentInformation; // Optional depending on age
    account: AccountCreation; // Reusing existing interface
    documents: StudentDocuments;
    termsAccepted: boolean;
    declarationHonor: boolean;
}
