export interface User {
    id: string;
    email: string;
    name: string;
    role: 'STUDENT' | 'ESTABLISHMENT' | 'ADMIN';
    avatar?: string;
}

export interface EstablishmentDashboardStats {
    totalStudents: number;
    newApplications: number;
    acceptedApplications: number;
    totalCourses: number;
}

export interface LoginResponse {
    success: boolean;
    token?: string;
    user?: User;
    stats?: EstablishmentDashboardStats; // Optional, only for establishments
    message?: string;
}
