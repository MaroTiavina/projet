import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Establishment } from '../models/establishment.model';

@Injectable({
    providedIn: 'root'
})
export class EstablishmentService {
    private establishments: Establishment[] = [
        // UNIVERSITES
        {
            id: 1,
            name: 'Université d\'Antananarivo',
            category: 'Université',
            description: 'La plus ancienne et principale université publique de Madagascar, située à Ankatso. Elle propose des formations en Droit, Sciences, Lettres et Médecine.',
            phone: '+261 20 22 241 14',
            imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Université de Toamasina',
            category: 'Université',
            description: 'Pôle d\'excellence académique sur la côte Est, spécialisé dans l\'économie, la gestion et les sciences marines.',
            phone: '+261 20 53 322 11',
            imageUrl: 'https://images.unsplash.com/photo-1592280771884-1cd5826af18e?q=80&w=1974&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'UCM (Université Catholique de Madagascar)',
            category: 'Université',
            description: 'Université privée reconnue pour la qualité de son enseignement en sciences sociales, philosophie et théologie à Ambatoroka.',
            phone: '+261 20 22 291 13',
            imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop'
        },

        // INSTITUTS
        {
            id: 10,
            name: 'ISCAM (Institut Supérieur de la Communication, des Affaires et du Management)',
            category: 'Institut',
            description: 'Leader dans la formation en management et communication à Madagascar, formant les futurs cadres dirigeants.',
            phone: '+261 20 22 686 78',
            imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 11,
            name: 'INSCAE (Institut National des Sciences Comptables et de l\'Administration d\'Entreprises)',
            category: 'Institut',
            description: 'Institut public de référence pour l\'expertise comptable et l\'administration des entreprises.',
            phone: '+261 20 22 226 77',
            imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 12,
            name: 'IST (Institut Supérieur de Technologie)',
            category: 'Institut',
            description: 'Formation de techniciens supérieurs et d\'ingénieurs opérationnels dans les filières industrielles et génie civil.',
            phone: '+261 20 22 415 97',
            imageUrl: 'https://images.unsplash.com/photo-1581094794320-c91bed7deb28?q=80&w=2000&auto=format&fit=crop'
        },

        // ECOLES (LYCEES / COLLEGES)
        {
            id: 20,
            name: 'Lycée Français de Tananarive (LFT)',
            category: 'Ecole',
            description: 'Etablissement scolaire d\'excellence proposant le programme français, de la seconde à la terminale.',
            phone: '+261 20 22 411 96',
            imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 21,
            name: 'Lycée Nanisana',
            category: 'Ecole',
            description: 'Lycée public réputé situé à Antananarivo, offrant un enseignement secondaire général de qualité.',
            phone: '+261 34 00 123 45',
            imageUrl: 'https://images.unsplash.com/photo-1427504743380-1664bf36aa11?q=80&w=1920&auto=format&fit=crop'
        },
        {
            id: 22,
            name: 'Collège Saint Michel',
            category: 'Ecole',
            description: 'Institution catholique historique à Amparibe, formant les élites malgaches depuis des décennies avec rigueur.',
            phone: '+261 20 22 209 88',
            imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop'
        },
        {
            id: 23,
            name: 'American School of Antananarivo (ASA)',
            category: 'Ecole',
            description: 'Ecole internationale proposant un cursus en anglais et le Baccalauréat International (IB).',
            phone: '+261 20 22 531 66',
            imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop'
        },

        // CENTRES DE FORMATION
        {
            id: 30,
            name: 'CNTEMAD (Centre National de Télé-Enseignement de Madagascar)',
            category: 'Centre de formation',
            description: 'Leader de l\'enseignement à distance, offrant des formations accessibles dans tout le pays.',
            phone: '+261 20 22 234 56',
            imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 31,
            name: 'NextA',
            category: 'Centre de formation',
            description: 'Plateforme d\'incubation et de formation dédiée à l\'entrepreneuriat et aux métiers du numérique.',
            phone: '+261 34 00 654 32',
            imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop'
        }
    ];

    getEstablishments(): Observable<Establishment[]> {
        return of(this.establishments);
    }

    getEstablishmentsByCategory(category: string): Observable<Establishment[]> {
        return of(this.establishments.filter(e => e.category.toLowerCase() === category.toLowerCase()));
    }
}
