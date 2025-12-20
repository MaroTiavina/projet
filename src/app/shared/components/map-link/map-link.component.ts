import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-map-link',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './map-link.component.html',
    styleUrls: ['./map-link.component.scss']
})
export class MapLinkComponent {
    @Input() latitude!: number;
    @Input() longitude!: number;
    @Input() establishmentName!: string;
    @Input() address!: string;

    constructor(private sanitizer: DomSanitizer) { }

    /**
     * Génère l'URL sécurisée pour l'iframe de la carte
     */
    getMapEmbedUrl(): SafeResourceUrl {
        const url = `https://maps.google.com/maps?q=${this.latitude},${this.longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }

    /**
     * Génère l'URL pour Google Maps avec les directions depuis la position actuelle
     */
    getDirectionsUrl(): string {
        // Google Maps Directions URL
        // origin=current+location utilise automatiquement la position de l'utilisateur
        return `https://www.google.com/maps/dir/?api=1&destination=${this.latitude},${this.longitude}&travelmode=driving`;
    }

    /**
     * Génère l'URL pour afficher l'établissement sur Google Maps
     */
    getMapUrl(): string {
        return `https://www.google.com/maps/search/?api=1&query=${this.latitude},${this.longitude}`;
    }

    /**
     * Génère l'URL pour Street View
     */
    getStreetViewUrl(): string {
        return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${this.latitude},${this.longitude}`;
    }

    /**
     * Ouvre l'itinéraire dans un nouvel onglet
     */
    openDirections(): void {
        window.open(this.getDirectionsUrl(), '_blank');
    }

    /**
     * Ouvre la carte dans un nouvel onglet
     */
    openMap(): void {
        window.open(this.getMapUrl(), '_blank');
    }

    /**
     * Ouvre Street View dans un nouvel onglet
     */
    openStreetView(): void {
        window.open(this.getStreetViewUrl(), '_blank');
    }
}
