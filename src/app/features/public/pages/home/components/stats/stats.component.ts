import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-stats',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './stats.component.html',
    styleUrls: ['./stats.component.scss']
})
export class StatsComponent implements OnInit {
    stats = [
        {
            id: 1,
            label: 'Établissements partenaires',
            value: 0,
            target: 150,
            suffix: '+'
        },
        {
            id: 2,
            label: 'Inscriptions traitées',
            value: 0,
            target: 12500,
            suffix: ''
        },
        {
            id: 3,
            label: 'Taux de réussite',
            value: 0,
            target: 98,
            suffix: '%'
        }
    ];

    ngOnInit() {
        this.animateStats();
    }

    animateStats() {
        this.stats.forEach(stat => {
            const duration = 2000; // 2 seconds
            const stepTime = 20;
            const steps = duration / stepTime;
            const increment = stat.target / steps;

            const timer = setInterval(() => {
                stat.value += increment;
                if (stat.value >= stat.target) {
                    stat.value = stat.target;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }
}
