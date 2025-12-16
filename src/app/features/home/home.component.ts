import { Component } from '@angular/core';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { FeaturesComponent } from '../../shared/components/features/features.component';
import { StatsComponent } from '../../shared/components/stats/stats.component';
import { HowItWorksComponent } from '../../shared/components/how-it-works/how-it-works.component';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [HeroComponent, FeaturesComponent, StatsComponent, HowItWorksComponent],
    templateUrl: './home.component.html'
})
export class HomeComponent { }
