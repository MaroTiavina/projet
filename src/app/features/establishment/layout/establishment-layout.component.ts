
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../shared/models/user.model';
import { NavbarComponent, MenuItem } from '../../../shared/components/navbar/navbar.component';

@Component({
    selector: 'app-establishment-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, NavbarComponent],
    templateUrl: './establishment-layout.component.html',
    styleUrls: ['./establishment-layout.component.scss']
})
export class EstablishmentLayoutComponent {
    currentUser: User | null = null;

    menuItems: MenuItem[] = [
        { label: 'Tableau de bord', link: '/establishment-dashboard', icon: 'dashboard' },
        { label: 'Candidatures', link: '/establishment-dashboard/applications', icon: 'description' },
        { label: 'Mes Étudiants', link: '/establishment-dashboard/students', icon: 'school' },
        { label: 'Formations', link: '/establishment-dashboard/courses', icon: 'library_books' },
        { label: 'Paramètres', link: '/establishment-dashboard/settings', icon: 'settings' }
    ];

    constructor(private authService: AuthService) {
        this.currentUser = this.authService.getCurrentUser();
    }

    logout() {
        this.authService.logout();
        window.location.href = '/login';
    }
}
