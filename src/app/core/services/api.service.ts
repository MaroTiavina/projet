import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
    LoginRequest,
    LoginResponse,
    EstablishmentRegisterRequest,
    StudentRegisterRequest,
    RegisterResponse,
    ApiError
} from '../models/api-contracts';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private readonly baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    // ===== AUTH ENDPOINTS =====

    /**
     * Login endpoint
     * POST /api/auth/login
     */
    login(credentials: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(
            `${this.baseUrl}/auth/login`,
            credentials
        ).pipe(
            catchError(this.handleError)
        );
    }

    /**
     * Establishment registration endpoint
     * POST /api/auth/register/establishment
     */
    registerEstablishment(data: EstablishmentRegisterRequest): Observable<RegisterResponse> {
        // If documents are File objects, convert to FormData
        const formData = this.toFormData(data);

        return this.http.post<RegisterResponse>(
            `${this.baseUrl}/auth/register/establishment`,
            formData
        ).pipe(
            catchError(this.handleError)
        );
    }

    /**
     * Student registration endpoint
     * POST /api/auth/register/student
     */
    registerStudent(data: StudentRegisterRequest): Observable<RegisterResponse> {
        const formData = this.toFormData(data);

        return this.http.post<RegisterResponse>(
            `${this.baseUrl}/auth/register/student`,
            formData
        ).pipe(
            catchError(this.handleError)
        );
    }

    // ===== FUTURE ENDPOINTS (Examples) =====

    /**
     * Get establishments list
     * GET /api/establishments?category=...&page=...
     */
    getEstablishments(params?: any): Observable<any> {
        const httpParams = new HttpParams({ fromObject: params || {} });

        return this.http.get(`${this.baseUrl}/establishments`, { params: httpParams })
            .pipe(catchError(this.handleError));
    }

    /**
     * Get news list
     * GET /api/news?category=...&page=...
     */
    getNews(params?: any): Observable<any> {
        const httpParams = new HttpParams({ fromObject: params || {} });

        return this.http.get(`${this.baseUrl}/news`, { params: httpParams })
            .pipe(catchError(this.handleError));
    }

    // ===== HELPERS =====

    /**
     * Convert object to FormData (for file uploads)
     */
    private toFormData(data: any): FormData {
        const formData = new FormData();

        Object.keys(data).forEach(key => {
            const value = data[key];

            // Handle nested objects (like documents)
            if (value && typeof value === 'object' && !(value instanceof File)) {
                if (Array.isArray(value)) {
                    value.forEach((item, index) => {
                        if (item instanceof File) {
                            formData.append(`${key}[${index}]`, item);
                        } else {
                            formData.append(`${key}[${index}]`, JSON.stringify(item));
                        }
                    });
                } else {
                    Object.keys(value).forEach(subKey => {
                        const subValue = value[subKey];
                        if (subValue instanceof File) {
                            formData.append(`${key}.${subKey}`, subValue);
                        } else if (subValue) {
                            formData.append(`${key}.${subKey}`, subValue);
                        }
                    });
                }
            } else if (value !== null && value !== undefined) {
                formData.append(key, value);
            }
        });

        return formData;
    }

    /**
     * Global error handler
     */
    private handleError(error: any): Observable<never> {
        console.error('API Error:', error);

        const apiError: ApiError = {
            success: false,
            error: error.error?.message || error.message || 'Une erreur est survenue',
            code: error.status?.toString(),
            details: error.error
        };

        return throwError(() => apiError);
    }
}
