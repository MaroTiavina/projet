import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../home/components/hero/hero.component';
import { FeaturesComponent } from '../home/components/features/features.component';
import { StatsComponent } from '../home/components/stats/stats.component';
import { HowItWorksComponent } from '../home/components/how-it-works/how-it-works.component';

@Component({
    selector: 'app-welcome',
    standalone: true,
    imports: [CommonModule, HeroComponent, FeaturesComponent, StatsComponent, HowItWorksComponent],
    templateUrl: './welcome.component.html'
})
export class WelcomeComponent { }
