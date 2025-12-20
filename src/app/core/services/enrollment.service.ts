import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Enrollment {
    id: number;
    establishmentId: number;
    establishmentName: string;
    studentId: number;
    status: 'pending' | 'approved' | 'rejected';
    submittedDate: Date;
    reviewedDate?: Date;
}

export interface EnrollmentApplication {
    personalInfo: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address: string;
    };
    documents: {
        [documentName: string]: File;
    };
}

@Injectable({
    providedIn: 'root'
})
export class EnrollmentService {

    private enrollments: Enrollment[] = [];
    private nextId = 1;

    constructor() { }

    /**
     * Soumettre une demande d'inscription à un établissement
     */
    enrollInEstablishment(establishmentId: number, establishmentName: string): Observable<Enrollment> {
        const newEnrollment: Enrollment = {
            id: this.nextId++,
            establishmentId,
            establishmentName,
            studentId: 1, // TODO: Get from auth service
            status: 'pending',
            submittedDate: new Date()
        };

        this.enrollments.push(newEnrollment);

        // Simulate API call with delay
        return of(newEnrollment).pipe(delay(500));
    }

    /**
     * Obtenir toutes les inscriptions de l'étudiant actuel
     */
    getMyEnrollments(): Observable<Enrollment[]> {
        // TODO: Filter by current student ID from auth service
        return of(this.enrollments).pipe(delay(300));
    }

    /**
     * Vérifier si l'étudiant est déjà inscrit à un établissement
     */
    isEnrolledInEstablishment(establishmentId: number): Observable<boolean> {
        const enrolled = this.enrollments.some(
            e => e.establishmentId === establishmentId && e.status !== 'rejected'
        );
        return of(enrolled);
    }

    /**
     * Obtenir le statut d'inscription pour un établissement
     */
    getEnrollmentStatus(establishmentId: number): Observable<Enrollment | null> {
        const enrollment = this.enrollments.find(
            e => e.establishmentId === establishmentId && e.status !== 'rejected'
        );
        return of(enrollment || null);
    }

    /**
     * Annuler une inscription en attente
     */
    /**
     * Soumettre une candidature complète avec informations et documents
     */
    submitEnrollmentApplication(
        establishmentId: number,
        establishmentName: string,
        personalInfo: any,
        documents: Map<string, File>
    ): Observable<Enrollment> {
        const newEnrollment: Enrollment = {
            id: this.nextId++,
            establishmentId,
            establishmentName,
            studentId: 1, // TODO: Get from auth service
            status: 'pending',
            submittedDate: new Date()
        };

        this.enrollments.push(newEnrollment);

        // In a real app, you would upload files to server here
        console.log('Application submitted:');
        console.log('Personal Info:', personalInfo);
        console.log('Documents:', Array.from(documents.keys()));

        // Simulate API call with delay
        return of(newEnrollment).pipe(delay(1000));
    }

    /**
     * Annuler une inscription en attente
     */
    cancelEnrollment(enrollmentId: number): Observable<boolean> {
        const index = this.enrollments.findIndex(e => e.id === enrollmentId);
        if (index !== -1 && this.enrollments[index].status === 'pending') {
            this.enrollments.splice(index, 1);
            return of(true).pipe(delay(300));
        }
        return of(false).pipe(delay(300));
    }
}
