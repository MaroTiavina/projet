import { User } from '../../shared/models/user.model';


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
