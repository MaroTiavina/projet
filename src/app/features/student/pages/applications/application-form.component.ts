import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationService } from '../../../../core/services/application.service';
import { EstablishmentService } from '../../../../core/services/establishment.service';
import { CreateApplicationRequest, DocumentType } from '../../../../core/models/application.model';
import { EstablishmentDetail } from '../../../../core/models/establishment.model';

@Component({
    selector: 'app-application-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './application-form.component.html',
    styleUrls: ['./application-form.component.scss']
})
export class ApplicationFormComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    establishmentId: string = '';

    currentStep: number = 1;
    totalSteps: number = 5;

    // Form data
    formData: CreateApplicationRequest = {
        establishmentId: '',
        firstName: '',
        lastName: '',
        dateOfBirth: new Date(),
        placeOfBirth: '',
        nationality: 'Malagasy',
        phone: '',
        email: '',
        address: '',
        city: '',
        postalCode: '',
        lastDiploma: '',
        lastSchool: '',
        graduationYear: new Date().getFullYear(),
        averageGrade: 0,
        desiredProgram: '',
        desiredLevel: 'Licence',
        startSession: '',
        motivation: ''
    };

    uploadedFiles: { [key: string]: File } = {};
    isSubmitting: boolean = false;
    submitSuccess: boolean = false;
    submitError: string = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private applicationService: ApplicationService,
        private establishmentService: EstablishmentService
    ) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        this.establishmentId = id || '';
        this.formData.establishmentId = this.establishmentId;

        // Load establishment details
        if (id) {
            this.establishmentService.getEstablishmentById(+id).subscribe(
                establishment => {
                    this.establishment = establishment || null;
                    if (this.establishment?.programs && this.establishment.programs.length > 0) {
                        this.formData.desiredProgram = this.establishment.programs[0].name;
                    }
                }
            );
        }
    }

    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < this.totalSteps) {
                this.currentStep++;
            }
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
        }
    }

    validateCurrentStep(): boolean {
        switch (this.currentStep) {
            case 1: // Personal Info
                return this.formData.firstName && this.formData.lastName &&
                    this.formData.email && this.formData.phone ? true : false;
            case 2: // Academic Info
                return this.formData.lastDiploma && this.formData.lastSchool ? true : false;
            case 3: // Program Selection
                return this.formData.desiredProgram && this.formData.desiredLevel ? true : false;
            case 4: // Documents
                return Object.keys(this.uploadedFiles).length >= 2; // At least 2 documents
            default:
                return true;
        }
    }

    onFileSelected(event: any, documentType: string) {
        const file = event.target.files[0];
        if (file) {
            this.uploadedFiles[documentType] = file;
        }
    }

    removeFile(documentType: string) {
        delete this.uploadedFiles[documentType];
    }

    submitApplication() {
        if (!this.validateCurrentStep()) {
            return;
        }

        this.isSubmitting = true;
        this.submitError = '';

        this.applicationService.submitApplication(this.formData).subscribe({
            next: (application) => {
                this.submitSuccess = true;
                this.isSubmitting = false;

                // Redirect to applications list after 2 seconds
                setTimeout(() => {
                    this.router.navigate(['/student/applications']);
                }, 2000);
            },
            error: (error) => {
                this.submitError = 'Une erreur est survenue lors de la soumission. Veuillez réessayer.';
                this.isSubmitting = false;
            }
        });
    }

    getStepTitle(): string {
        switch (this.currentStep) {
            case 1: return 'Informations Personnelles';
            case 2: return 'Parcours Académique';
            case 3: return 'Choix de Formation';
            case 4: return 'Documents Requis';
            case 5: return 'Récapitulatif';
            default: return '';
        }
    }

    getDocumentTypes(): string[] {
        return Object.values(DocumentType);
    }
}
