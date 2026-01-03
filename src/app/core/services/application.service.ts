import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Application, ApplicationStatus, CreateApplicationRequest } from '../models/application.model';

@Injectable({
    providedIn: 'root'
})
export class ApplicationService {
    private applications: Application[] = [];

    constructor() { }

    /**
     * Get all applications for the current student
     */
    getMyApplications(): Observable<Application[]> {
        // Mock data - In production, this would call an API
        return of(this.applications).pipe(delay(300));
    }

    /**
     * Get a specific application by ID
     */
    getApplicationById(id: string): Observable<Application | undefined> {
        const application = this.applications.find(app => app.id === id);
        return of(application).pipe(delay(200));
    }

    /**
     * Submit a new application
     */
    submitApplication(request: CreateApplicationRequest): Observable<Application> {
        const newApplication: Application = {
            id: this.generateId(),
            ...request,
            studentId: 'current-student-id', // Would come from AuthService
            studentName: `${request.firstName} ${request.lastName}`,
            studentEmail: request.email,
            establishmentName: 'Université Example', // Would be fetched from establishment
            status: ApplicationStatus.SUBMITTED,
            documents: [],
            createdAt: new Date(),
            updatedAt: new Date(),
            submittedAt: new Date()
        };

        this.applications.push(newApplication);
        return of(newApplication).pipe(delay(500));
    }

    /**
     * Update application status (for admin/establishment)
     */
    updateApplicationStatus(id: string, status: ApplicationStatus, notes?: string): Observable<Application> {
        const app = this.applications.find(a => a.id === id);
        if (app) {
            app.status = status;
            app.reviewedAt = new Date();
            app.reviewNotes = notes;
            app.updatedAt = new Date();
            return of(app).pipe(delay(300));
        }
        throw new Error('Application not found');
    }

    /**
     * Upload document for an application
     */
    uploadDocument(applicationId: string, file: File, documentType: string): Observable<string> {
        // Mock file upload - In production, this would upload to a server/cloud storage
        const fileUrl = `https://storage.example.com/applications/${applicationId}/${file.name}`;
        return of(fileUrl).pipe(delay(1000));
    }

    /**
     * Delete an application (only drafts)
     */
    deleteApplication(id: string): Observable<boolean> {
        const index = this.applications.findIndex(app => app.id === id);
        if (index !== -1 && this.applications[index].status === ApplicationStatus.DRAFT) {
            this.applications.splice(index, 1);
            return of(true).pipe(delay(200));
        }
        return of(false).pipe(delay(200));
    }

    private generateId(): string {
        return 'app-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
}
