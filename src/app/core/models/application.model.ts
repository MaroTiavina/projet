export interface Application {
    id: string;
    establishmentId: string;
    establishmentName: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    status: ApplicationStatus;

    // Personal Information
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    placeOfBirth: string;
    nationality: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;

    // Academic Information
    lastDiploma: string;
    lastSchool: string;
    graduationYear: number;
    averageGrade: number;

    // Program Selection
    desiredProgram: string;
    desiredLevel: string; // Licence, Master, Doctorat
    startSession: string; // Semester/Year

    // Documents
    documents: ApplicationDocument[];

    // Additional Info
    motivation: string;
    specialNeeds?: string;

    // Metadata
    submittedAt?: Date;
    reviewedAt?: Date;
    reviewedBy?: string;
    reviewNotes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ApplicationDocument {
    id: string;
    type: DocumentType;
    fileName: string;
    fileUrl: string;
    fileSize: number;
    uploadedAt: Date;
}

export enum ApplicationStatus {
    DRAFT = 'Brouillon',
    SUBMITTED = 'Soumis',
    UNDER_REVIEW = 'En cours d\'examen',
    ACCEPTED = 'Accepté',
    REJECTED = 'Refusé',
    WAITLISTED = 'Liste d\'attente'
}

export enum DocumentType {
    ID_CARD = 'Carte d\'identité',
    PHOTO = 'Photo d\'identité',
    DIPLOMA = 'Diplôme',
    TRANSCRIPT = 'Relevé de notes',
    BIRTH_CERTIFICATE = 'Acte de naissance',
    MOTIVATION_LETTER = 'Lettre de motivation',
    CV = 'CV',
    RECOMMENDATION_LETTER = 'Lettre de recommandation'
}

export interface CreateApplicationRequest {
    establishmentId: string;
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    placeOfBirth: string;
    nationality: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    lastDiploma: string;
    lastSchool: string;
    graduationYear: number;
    averageGrade: number;
    desiredProgram: string;
    desiredLevel: string;
    startSession: string;
    motivation: string;
    specialNeeds?: string;
}
