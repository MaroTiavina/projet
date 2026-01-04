import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Establishment, EstablishmentDetail } from '../models/establishment.model';
import { ESTABLISHMENTS_DATA } from '../../features/public/pages/establishments/establishment-detail/establishment-detail.data';

@Injectable({
    providedIn: 'root'
})
export class EstablishmentService {

    constructor() { }

    getEstablishments(): Observable<Establishment[]> {
        // Return the list from the centralized data file
        return of(ESTABLISHMENTS_DATA);
    }

    getEstablishmentById(id: number): Observable<EstablishmentDetail> {
        const establishment = ESTABLISHMENTS_DATA.find(e => e.id === Number(id));

        if (!establishment) {
            throw new Error(`Establishment with ID ${id} not found`);
        }

        return of(establishment);
    }
    // State management for Student Filters
    private _studentFilters: any = null;

    getStudentFilters(): any {
        return this._studentFilters;
    }

    setStudentFilters(filters: any) {
        this._studentFilters = filters;
    }

    clearStudentFilters() {
        this._studentFilters = null;
    }
}
