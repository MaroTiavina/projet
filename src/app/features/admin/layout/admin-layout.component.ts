
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../shared/models/user.model';
import { NavbarComponent, MenuItem } from '../../../shared/components/navbar/navbar.component';

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, NavbarComponent],
    templateUrl: './admin-layout.component.html',
    styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
    currentUser: User | null = null;

    menuItems: MenuItem[] = [
        { label: 'Tableau de bord', link: '/admin-dashboard', icon: 'dashboard' },
        { label: 'Utilisateurs', link: '/admin-dashboard/users', icon: 'people' },
        { label: 'Établissements', link: '/admin-dashboard/establishments', icon: 'school' },
        { label: 'Statistiques', link: '/admin-dashboard/statistics', icon: 'bar_chart' },
        { label: 'Paramètres', link: '/admin-dashboard/settings', icon: 'settings' }
    ];

    constructor(private authService: AuthService) {
        this.currentUser = this.authService.getCurrentUser();
    }

    logout() {
        this.authService.logout();
        window.location.href = '/login';
    }
}
