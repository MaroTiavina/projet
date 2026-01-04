
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../shared/models/user.model';
import { NavbarComponent, MenuItem } from '../../../shared/components/navbar/navbar.component';

@Component({
    selector: 'app-student-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, NavbarComponent],
    templateUrl: './student-layout.component.html',
    styleUrls: ['./student-layout.component.scss']
})
export class StudentLayoutComponent {
    currentUser: User | null = null;

    menuItems: MenuItem[] = [
        { label: 'Établissements', link: '/student/establishments', icon: 'school' },
        { label: 'Mes Inscriptions', link: '/student/applications', icon: 'assignment' },
        { label: 'Actualités', link: '/student/news', icon: 'article' },
        { label: 'Tableau de bord', link: '/student/dashboard', icon: 'dashboard' }
    ];

    constructor(private authService: AuthService) {
        this.currentUser = this.authService.getCurrentUser();
    }

    logout() {
        this.authService.logout();
        window.location.href = '/login';
    }
}
