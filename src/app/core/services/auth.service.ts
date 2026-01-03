import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap, map } from 'rxjs/operators';
import { LoginResponse } from '../models/auth-response.model';
import { LoginRequest } from '../models/api-contracts';
import { ApiService } from './api.service';
import { TokenService } from './token.service';
import { UserService } from './user.service';
import { environment } from '../../../environments/environment';
import { User } from '../../shared/models/user.model';
import { Role } from '../../shared/models/role.enum';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(
        private apiService: ApiService,
        private tokenService: TokenService,
        private userService: UserService
    ) { }

    login(credentials: LoginRequest): Observable<LoginResponse> {
        const login$ = environment.useMockData
            ? this.mockLogin(credentials)
            : this.apiService.login(credentials);

        return login$.pipe(
            tap((res: LoginResponse) => {
                if (res.success) {
                    if (res.token) {
                        this.tokenService.saveToken(res.token);
                    }
                    if (res.user) {
                        this.userService.saveUser(res.user);
                    }
                }
            })
        );
    }

    logout(): void {
        this.tokenService.removeToken();
        this.userService.removeUser();
        // Redirect logic should be handled by component or via router events if needed
    }

    isAuthenticated(): boolean {
        return this.tokenService.isValid();
    }

    getCurrentUser(): User | null {
        return this.userService.currentUserValue;
    }

    private mockLogin(credentials: LoginRequest): Observable<LoginResponse> {
        console.log('--- Mock Login ---', credentials);

        let mockUser: User;
        let response: LoginResponse = {
            success: true,
            token: 'mock-jwt-token-xyz'
        };

        if (credentials.email.includes('univ') || credentials.email.includes('ecole')) {
            mockUser = {
                id: 'e-456',
                email: credentials.email,
                name: 'Université d\'Antananarivo',
                role: Role.ESTABLISHMENT,
                avatar: 'assets/avatars/univ.png'
            };
            response.stats = {
                totalStudents: 1250,
                newApplications: 45,
                acceptedApplications: 320,
                totalCourses: 12
            };
            response.user = mockUser;
        } else if (credentials.email.includes('admin')) {
            mockUser = {
                id: 'a-789',
                email: credentials.email,
                name: 'Super Administrateur',
                role: Role.ADMIN,
                avatar: 'assets/avatars/admin.png'
            };
            response.user = mockUser;
        } else {
            mockUser = {
                id: 'u-123',
                email: credentials.email,
                name: 'Maro',
                role: Role.STUDENT,
                avatar: 'assets/avatars/student.png'
            };
            response.user = mockUser;
        }

        return of(response).pipe(delay(environment.mockDelay));
    }
}
