// ===========================
// API REQUEST/RESPONSE CONTRACTS
// ===========================

// ----- AUTH ENDPOINTS -----

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    token: string;
    user: UserDTO;
    stats?: EstablishmentStatsDTO; // Optional for establishments
    message?: string;
}

import { Role } from '../../shared/models/role.enum';

// ...

export interface UserDTO {
    id: string;
    email: string;
    name: string;
    role: Role;
    avatar?: string;
    createdAt?: string;
}

export interface EstablishmentStatsDTO {
    totalStudents: number;
    newApplications: number;
    acceptedApplications: number;
    totalCourses: number;
}

// ----- REGISTRATION ENDPOINTS -----

export interface EstablishmentRegisterRequest {
    // Step 1: Identity & Legal
    name: string;
    type: string;
    legalStatus: string;
    registrationNumber: string;
    foundationDate: string;

    // Step 2: Contact & Representative
    address: string;
    city: string;
    postalCode: string;
    phone: string;
    email: string;
    website?: string;
    representativeName: string;
    representativeTitle: string;
    representativePhone: string;
    representativeEmail: string;

    // Step 3: Documents & Pedagogical
    documents: {
        legalDocument: File | string;
        accreditation: File | string;
        otherDocs?: File[] | string[];
    };
    accreditationStatus: string;
    programs: string[];
    capacity: number;

    // Step 4: Account
    accountEmail: string;
    password: string;
}

export interface StudentRegisterRequest {
    // Step 1: Identity & Contact
    firstName: string;
    lastName: string;
    birthDate: string;
    birthPlace: string;
    gender: string;
    nationality: string;
    cin?: string;
    address: string;
    city: string;
    phone: string;
    email: string;

    // Step 2: Academic & Orientation
    lastDiploma: string;
    lastSchool: string;
    graduationYear: string;
    desiredField: string;
    desiredLevel: string;
    preferredEstablishment?: string;

    // Step 3: Parents (if minor)
    parentName?: string;
    parentPhone?: string;
    parentEmail?: string;
    parentAddress?: string;

    // Step 4: Account & Documents
    accountEmail: string;
    password: string;
    documents: {
        birthCertificate: File | string;
        diploma: File | string;
        photo: File | string;
        otherDocs?: File[] | string[];
    };
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    userId?: string;
    requiresVerification?: boolean;
    redirectUrl?: string;
}

// ----- COMMON TYPES -----

export interface ApiError {
    success: false;
    error: string;
    code?: string;
    details?: any;
}

export interface PaginatedResponse<T> {
    success: true;
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        totalPages: number;
        totalItems: number;
    };
}

// ----- FUTURE ENDPOINTS (Placeholders) -----

export interface EstablishmentListRequest {
    category?: string;
    search?: string;
    page?: number;
    pageSize?: number;
}

export interface NewsListRequest {
    category?: string;
    page?: number;
    pageSize?: number;
}
