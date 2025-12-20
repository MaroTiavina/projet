import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/auth.model';

@Component({
    selector: 'app-establishment-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './establishment-layout.component.html',
    styleUrls: ['./establishment-layout.component.scss']
})
export class EstablishmentLayoutComponent {
    currentUser: User | null = null;
    isSidebarOpen = true;

    constructor(private authService: AuthService) {
        this.currentUser = this.authService.getCurrentUser();
    }

    logout() {
        this.authService.logout();
        // In a real app, redirect to login
        window.location.href = '/login';
    }

    toggleSidebar() {
        this.isSidebarOpen = !this.isSidebarOpen;
    }
}
