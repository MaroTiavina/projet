import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { LoginResponse, User } from '../models/auth.model';
import { LoginRequest } from '../models/api-contracts';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUser: User | null = null;
    private readonly STORAGE_KEY = 'auth_user';

    constructor(private apiService: ApiService) {
        // Check local storage on init
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            this.currentUser = JSON.parse(saved);
        }
    }

    /**
     * Login method - supports both MOCK and REAL API
     * Toggle via environment.useMockData
     */
    login(credentials: LoginRequest): Observable<LoginResponse> {
        if (environment.useMockData) {
            return this.mockLogin(credentials);
        } else {
            // Real API call
            return this.apiService.login(credentials).pipe(
                tap(res => {
                    if (res.success && res.user) {
                        this.currentUser = res.user;
                        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(res.user));
                    }
                })
            );
        }
    }

    /**
     * MOCK Login (for development)
     */
    private mockLogin(credentials: LoginRequest): Observable<LoginResponse> {
        console.log('--- Mock Login ---', credentials);

        // MOCK LOGIC based on email patterns:
        // PRIORITÉ: "univ" ou "ecole" -> ESTABLISHMENT (vérifié en PREMIER)
        // Puis: "admin" (seul, sans univ/ecole) -> ADMIN  
        // Autres: STUDENT

        let mockUser: User;
        let response: LoginResponse = {
            success: true,
            token: 'mock-jwt-token-xyz'
        };

        // Check for ESTABLISHMENT FIRST (prioritaire)
        if (credentials.email.includes('univ') || credentials.email.includes('ecole')) {
            mockUser = {
                id: 'e-456',
                email: credentials.email,
                name: 'Université d\'Antananarivo',
                role: 'ESTABLISHMENT',
                avatar: 'assets/avatars/univ.png'
            };

            // Add fake stats for the dashboard
            response.stats = {
                totalStudents: 1250,
                newApplications: 45,
                acceptedApplications: 320,
                totalCourses: 12
            };
            response.user = mockUser;
        }
        // Check for ADMIN (only if not establishment)
        else if (credentials.email.includes('admin')) {
            mockUser = {
                id: 'a-789',
                email: credentials.email,
                name: 'Super Administrateur',
                role: 'ADMIN',
                avatar: 'assets/avatars/admin.png'
            };
            response.user = mockUser;
        }
        // Default to STUDENT
        else {
            mockUser = {
                id: 'u-123',
                email: credentials.email,
                name: 'Maro',
                role: 'STUDENT',
                avatar: 'assets/avatars/student.png'
            };
            response.user = mockUser;
        }

        return of(response).pipe(
            delay(environment.mockDelay),
            tap(res => {
                if (res.success && res.user) {
                    this.currentUser = res.user;
                    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(res.user));
                }
            })
        );
    }

    logout() {
        console.log('--- Logout ---');
        this.currentUser = null;
        localStorage.removeItem(this.STORAGE_KEY);
    }

    getCurrentUser(): User | null {
        return this.currentUser;
    }

    isAuthenticated(): boolean {
        return !!this.currentUser;
    }
}
