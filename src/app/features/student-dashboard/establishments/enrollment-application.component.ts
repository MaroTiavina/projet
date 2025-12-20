import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EstablishmentDetail } from '../../../core/models/establishment.model';
import { MOCK_ESTABLISHMENTS } from '../../establishments/establishment-detail/establishment-detail.data';
import { EnrollmentService, EnrollmentApplication, Enrollment } from '../../../core/services/enrollment.service';

interface DocumentUpload {
    name: string;
    file: File | null;
    uploaded: boolean;
    error: string | null;
}

@Component({
    selector: 'app-enrollment-application',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './enrollment-application.component.html',
    styleUrls: ['./enrollment-application.component.scss']
})
export class EnrollmentApplicationComponent implements OnInit {
    establishment: EstablishmentDetail | null = null;
    applicationForm!: FormGroup;
    documents: DocumentUpload[] = [];
    isSubmitting = false;
    submitSuccess = false;
    submitError = false;

    // File upload constraints
    readonly MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
    readonly ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private fb: FormBuilder,
        private enrollmentService: EnrollmentService
    ) { }

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadEstablishment(+id);
        } else {
            this.router.navigate(['/student-dashboard/establishments']);
        }
    }

    private loadEstablishment(id: number) {
        const found = MOCK_ESTABLISHMENTS.find(e => e.id === id);
        if (found) {
            this.establishment = found;
            this.initializeForm();
            this.initializeDocuments();
        } else {
            this.router.navigate(['/student-dashboard/establishments']);
        }
    }

    private initializeForm() {
        this.applicationForm = this.fb.group({
            firstName: ['', [Validators.required, Validators.minLength(2)]],
            lastName: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-()]+$/)]],
            address: ['', [Validators.required, Validators.minLength(10)]]
        });
    }

    private initializeDocuments() {
        if (!this.establishment) return;

        const requiredDocs = this.establishment.admissionRequirements.requiredDocuments;
        this.documents = requiredDocs.map(docName => ({
            name: docName,
            file: null,
            uploaded: false,
            error: null
        }));
    }

    onFileSelected(event: Event, index: number) {
        const input = event.target as HTMLInputElement;
        if (!input.files || input.files.length === 0) return;

        const file = input.files[0];
        const document = this.documents[index];

        // Reset previous state
        document.error = null;

        // Validate file type
        if (!this.ALLOWED_TYPES.includes(file.type)) {
            document.error = 'Format non supporté. Utilisez PDF, JPEG ou PNG.';
            document.file = null;
            document.uploaded = false;
            return;
        }

        // Validate file size
        if (file.size > this.MAX_FILE_SIZE) {
            document.error = 'Fichier trop volumineux. Maximum 5 MB.';
            document.file = null;
            document.uploaded = false;
            return;
        }

        // File is valid
        document.file = file;
        document.uploaded = true;
    }

    removeDocument(index: number) {
        this.documents[index].file = null;
        this.documents[index].uploaded = false;
        this.documents[index].error = null;
    }

    getDocumentIcon(docName: string): string {
        const name = docName.toLowerCase();
        if (name.includes('photo')) return '📸';
        if (name.includes('diplôme') || name.includes('bac')) return '🎓';
        if (name.includes('acte') || name.includes('naissance')) return '📋';
        if (name.includes('certificat')) return '✅';
        if (name.includes('bulletin') || name.includes('notes')) return '📊';
        if (name.includes('cv')) return '📄';
        if (name.includes('lettre')) return '✉️';
        return '📎';
    }

    getUploadedCount(): number {
        return this.documents.filter(d => d.uploaded).length;
    }

    getTotalDocuments(): number {
        return this.documents.length;
    }

    isFormValid(): boolean {
        return this.applicationForm.valid && this.getUploadedCount() === this.getTotalDocuments();
    }

    formatFileSize(bytes: number): string {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }

    onSubmit() {
        if (!this.isFormValid() || !this.establishment || this.isSubmitting) {
            return;
        }

        this.isSubmitting = true;
        this.submitError = false;

        // Prepare documents map
        const documentsMap = new Map<string, File>();
        this.documents.forEach(doc => {
            if (doc.file) {
                documentsMap.set(doc.name, doc.file);
            }
        });

        // Prepare application data
        const applicationData: EnrollmentApplication = {
            personalInfo: this.applicationForm.value,
            documents: Object.fromEntries(documentsMap)
        };

        // Submit application
        this.enrollmentService.submitEnrollmentApplication(
            this.establishment.id,
            this.establishment.name,
            applicationData.personalInfo,
            documentsMap
        ).subscribe({
            next: (enrollment: Enrollment) => {
                this.isSubmitting = false;
                this.submitSuccess = true;

                // Redirect to establishments list after 2 seconds
                setTimeout(() => {
                    this.router.navigate(['/student-dashboard/establishments'], {
                        queryParams: { enrolled: 'success' }
                    });
                }, 2000);
            },
            error: (error: any) => {
                this.isSubmitting = false;
                this.submitError = true;
                console.error('Error submitting application:', error);
            }
        });
    }

    goBack() {
        if (this.establishment) {
            this.router.navigate(['/student-dashboard/establishments', this.establishment.id]);
        } else {
            this.router.navigate(['/student-dashboard/establishments']);
        }
    }
}
