import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';
import { EstablishmentDashboardStats } from '../../../../core/models/auth-response.model';

@Component({
    selector: 'app-dashboard-home',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard-home.component.html',
    styleUrls: ['./dashboard-home.component.scss']
})
export class DashboardHomeComponent implements OnInit {
    stats: EstablishmentDashboardStats | null = null;
    isLoading = true;

    constructor(private authService: AuthService) { }

    ngOnInit() {
        // In a real app, we would fetch stats here.
        // For now, we simulate fetching using the auth login response structure 
        // or just re-login silently to get stats, OR we store stats in layout.
        // To keep it simple, we'll re-login silently or mock data directly again.
        // Actually, let's just use hardcoded mock data for now, or if AuthService stored it in LocalStorage, we could use that.

        // Simulating API call
        setTimeout(() => {
            this.stats = {
                totalStudents: 1250,
                newApplications: 45,
                acceptedApplications: 320,
                totalCourses: 12
            };
            this.isLoading = false;
        }, 1000);
    }
}
