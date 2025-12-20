import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ApiService } from './api.service';
import { EstablishmentRegisterRequest, StudentRegisterRequest, RegisterResponse } from '../models/api-contracts';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class RegistrationService {

    constructor(private apiService: ApiService) { }

    /**
     * Submit Establishment Registration
     * Supports both MOCK and REAL API
     */
    submitEstablishment(data: any): Observable<RegisterResponse> {
        if (environment.useMockData) {
            return this.mockSubmitEstablishment(data);
        } else {
            // Real API call
            return this.apiService.registerEstablishment(data as EstablishmentRegisterRequest);
        }
    }

    /**
     * Submit Student Registration
     * Supports both MOCK and REAL API
     */
    submitStudent(data: any): Observable<RegisterResponse> {
        if (environment.useMockData) {
            return this.mockSubmitStudent(data);
        } else {
            // Real API call
            return this.apiService.registerStudent(data as StudentRegisterRequest);
        }
    }

    // ===== MOCK METHODS (for development) =====

    private mockSubmitEstablishment(data: any): Observable<RegisterResponse> {
        console.log('--- Mock Submit Establishment ---', data);

        return of({
            success: true,
            message: 'Votre demande d\'inscription a été envoyée avec succès. Vous recevrez une confirmation par email.',
            userId: 'mock-establishment-id-' + Date.now(),
            requiresVerification: true
        }).pipe(delay(environment.mockDelay));
    }

    private mockSubmitStudent(data: any): Observable<RegisterResponse> {
        console.log('--- Mock Submit Student ---', data);

        return of({
            success: true,
            message: 'Votre inscription a été envoyée avec succès. Vous recevrez une confirmation par email.',
            userId: 'mock-student-id-' + Date.now(),
            requiresVerification: true
        }).pipe(delay(environment.mockDelay));
    }
}
