import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrientationService, QuestionnaireData, OrientationResult, Guide } from '../../../../core/services/orientation.service';

@Component({
    selector: 'app-orientation',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './orientation.component.html',
    styleUrls: ['./orientation.component.scss']
})
export class OrientationComponent implements OnInit {
    currentStep: 'intro' | 'form' | 'loading' | 'results' = 'intro';

    // Form Data
    formData: QuestionnaireData = {
        level: '',
        interests: [],
        goal: ''
    };

    // Options
    levels = ['Seconde', 'Première', 'Terminale', 'Bachelier', 'Etudiant Supérieur'];
    interestOptions = ['Sciences', 'Technologie', 'Commerce', 'Gestion', 'Art', 'Littérature', 'Santé', 'Social'];
    goals = ['Trouver un métier', 'Poursuivre des études longues', 'Formation courte & professionnalisante', 'Entreprendre'];

    // Results
    results: OrientationResult[] = [];
    guides: Guide[] = [];

    // Helper for UI
    formStep = 1; // Internal steps within the form

    constructor(private orientationService: OrientationService) { }

    ngOnInit() {
        this.orientationService.getGuides().subscribe(data => this.guides = data);
    }

    startQuestionnaire() {
        this.currentStep = 'form';
        this.formStep = 1;
        // Smooth scroll to form if needed
    }

    toggleInterest(interest: string) {
        const index = this.formData.interests.indexOf(interest);
        if (index === -1) {
            if (this.formData.interests.length < 3) {
                this.formData.interests.push(interest);
            }
        } else {
            this.formData.interests.splice(index, 1);
        }
    }

    nextFormStep() {
        if (this.formStep < 3) {
            this.formStep++;
        } else {
            this.submitForm();
        }
    }

    prevFormStep() {
        if (this.formStep > 1) {
            this.formStep--;
        }
    }

    submitForm() {
        this.currentStep = 'loading';
        this.orientationService.submitQuestionnaire(this.formData).subscribe(results => {
            this.results = results;
            this.currentStep = 'results';
        });
    }

    restart() {
        this.currentStep = 'intro';
        this.formData = { level: '', interests: [], goal: '' };
        this.formStep = 1;
    }
}
