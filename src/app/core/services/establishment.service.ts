import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Establishment } from '../models/establishment.model';

@Injectable({
    providedIn: 'root'
})
export class EstablishmentService {

    constructor() { }

    getEstablishments(): Observable<Establishment[]> {
        // Mock data matching the 4 establishments with detail pages
        const establishments: Establishment[] = [
            {
                id: 1,
                name: 'Université d\'Antananarivo',
                category: 'Université',
                description: 'La plus ancienne et prestigieuse université de Madagascar formant l\'élite intellectuelle depuis 1961',
                phone: '+261 20 22 227 32',
                imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80'
            },
            {
                id: 2,
                name: 'Institut Supérieur Polytechnique de Madagascar (ISPM)',
                category: 'Institut',
                description: 'Formation d\'excellence en ingénierie et technologies - Taux d\'insertion professionnelle de 95%',
                phone: '+261 34 05 123 45',
                imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80'
            },
            {
                id: 3,
                name: 'ESMIA - École Supérieure de Management et d\'Innovation',
                category: 'Ecole',
                description: 'Excellence en management et administration des affaires - 92% d\'employabilité à 6 mois',
                phone: '+261 20 22 456 78',
                imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80'
            },
            {
                id: 4,
                name: 'ENI - École Nationale d\'Informatique',
                category: 'Ecole',
                description: 'Formation d\'excellence en informatique et technologies numériques - Taux d\'emploi de 98%',
                phone: '+261 20 22 333 44',
                imageUrl: 'https://images.unsplash.com/photo-1581094794320-c91bed7deb28?w=800&q=80'
            },
            {
                id: 5,
                name: 'Lycée Français de Tananarive (LFT)',
                category: 'Ecole',
                description: 'Établissement d\'excellence suivant le programme français - De la maternelle à la Terminale',
                phone: '+261 20 22 411 96',
                imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80'
            },
            {
                id: 6,
                name: 'Collège Saint Michel',
                category: 'Ecole',
                description: 'Institution catholique historique à Amparibe formant les élites malgaches depuis 1933',
                phone: '+261 20 22 209 88',
                imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80'
            },
            {
                id: 7,
                name: 'NextA - Académie du Numérique',
                category: 'Centre de formation',
                description: 'Incubateur et centre de formation en entrepreneuriat digital et technologies',
                phone: '+261 34 00 654 32',
                imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80'
            }
        ];

        return of(establishments);
    }
}
