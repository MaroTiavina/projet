import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { RegistrationService } from '../../../../../core/services/registration.service';
import { EstablishmentRegistrationForm } from '../../../../../core/models/registration.model';

@Component({
    selector: 'app-register-establishment',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './register-establishment.component.html',
    styleUrls: ['./register-establishment.component.scss']
})
export class RegisterEstablishmentComponent implements OnInit {
    currentStep = 1;
    totalSteps = 4;
    isSubmitting = false;
    submitSuccess = false;

    // Forms for each step
    step1Form!: FormGroup; // Identity & Legal
    step2Form!: FormGroup; // Contact & Representative
    step3Form!: FormGroup; // Documents & Pedagogical
    step4Form!: FormGroup; // Account & Validation

    // File previews (mock)
    files: { [key: string]: string } = {};

    constructor(
        private fb: FormBuilder,
        private registrationService: RegistrationService,
        private router: Router
    ) { }

    ngOnInit() {
        this.initForms();
        // Load draft if exists (optional future enhancement)
    }

    initForms() {
        // STEP 1: Identité & Identification Légale
        this.step1Form = this.fb.group({
            officialName: ['', Validators.required],
            acronym: [''],
            type: ['Public', Validators.required],
            level: [[], Validators.required], // Multi-select to be handled customized

            authNumber: ['', Validators.required],
            authority: ['', Validators.required],
            ministry: ['', Validators.required],
            regionalDirection: [''],
            creationDate: ['', Validators.required],
            legalStatus: ['Public', Validators.required]
        });

        // STEP 2: Coordonnées & Représentant
        this.step2Form = this.fb.group({
            address: ['', Validators.required],
            region: ['', Validators.required],
            city: ['', Validators.required],
            district: [''],
            phone: ['', [Validators.required, Validators.pattern(/^[0-9+ ]{9,15}$/)]],
            email: ['', [Validators.required, Validators.email]],
            website: [''],

            repFullName: ['', Validators.required],
            repFunction: ['', Validators.required],
            repPhone: ['', Validators.required],
            repEmail: ['', [Validators.required, Validators.email]]
        });

        // STEP 3: Documents & Pédagogique
        this.step3Form = this.fb.group({
            // File inputs don't bind directly to form controls easily in Angular standard, 
            // but we can track validity via Validators.required if needed.
            // For now, we'll manually check file existence for required docs.
            description: ['', Validators.required],
            mission: [''],
            capacity: [null, [Validators.required, Validators.min(1)]],
            onlineRegistration: [true],
            registrationStartDate: [''],
            registrationEndDate: ['']
        });

        // STEP 4: Compte & Validation
        this.step4Form = this.fb.group({
            accountEmail: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(8)]],
            confirmPassword: ['', Validators.required],
            termsAccepted: [false, Validators.requiredTrue],
            declarationHonor: [false, Validators.requiredTrue]
        }, { validators: this.passwordMatchValidator });
    }

    passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
        const password = control.get('password');
        const confirm = control.get('confirmPassword');
        if (password && confirm && password.value !== confirm.value) {
            return { passwordMismatch: true };
        }
        return null;
    }

    // --- Navigation ---

    nextStep() {
        let currentForm: FormGroup;
        if (this.currentStep === 1) currentForm = this.step1Form;
        else if (this.currentStep === 2) currentForm = this.step2Form;
        else if (this.currentStep === 3) currentForm = this.step3Form;
        else return;

        if (currentForm.valid) {
            this.currentStep++;
            window.scrollTo(0, 0);
        } else {
            currentForm.markAllAsTouched();
            // Optional: scroll to error
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            window.scrollTo(0, 0);
        }
    }

    // --- File Handling ---

    onFileSelected(event: any, key: string) {
        const file = event.target.files[0];
        if (file) {
            this.files[key] = file.name;
        }
    }

    // --- Submission ---

    submitRegistration() {
        if (this.step4Form.valid) {
            this.isSubmitting = true;

            const formData: EstablishmentRegistrationForm = {
                identity: {
                    officialName: this.step1Form.value.officialName,
                    acronym: this.step1Form.value.acronym,
                    type: this.step1Form.value.type,
                    level: this.step1Form.value.level
                },
                legal: {
                    authNumber: this.step1Form.value.authNumber,
                    authority: this.step1Form.value.authority,
                    ministry: this.step1Form.value.ministry,
                    regionalDirection: this.step1Form.value.regionalDirection,
                    creationDate: this.step1Form.value.creationDate,
                    legalStatus: this.step1Form.value.legalStatus
                },
                contact: {
                    address: this.step2Form.value.address,
                    region: this.step2Form.value.region,
                    city: this.step2Form.value.city,
                    district: this.step2Form.value.district,
                    phone: this.step2Form.value.phone,
                    email: this.step2Form.value.email,
                    website: this.step2Form.value.website
                },
                representative: {
                    fullName: this.step2Form.value.repFullName,
                    function: this.step2Form.value.repFunction,
                    phone: this.step2Form.value.repPhone,
                    email: this.step2Form.value.repEmail
                },
                documents: {}, // Handle file uploads in real implementation
                pedagogical: {
                    description: this.step3Form.value.description,
                    mission: this.step3Form.value.mission,
                    capacity: this.step3Form.value.capacity,
                    onlineRegistration: this.step3Form.value.onlineRegistration,
                    registrationStartDate: this.step3Form.value.registrationStartDate,
                    registrationEndDate: this.step3Form.value.registrationEndDate
                },
                account: {
                    email: this.step4Form.value.accountEmail,
                    password: this.step4Form.value.password,
                    confirmPassword: this.step4Form.value.confirmPassword
                },
                termsAccepted: this.step4Form.value.termsAccepted,
                declarationHonor: this.step4Form.value.declarationHonor
            };

            this.registrationService.submitEstablishment(formData).subscribe({
                next: (response) => {
                    this.isSubmitting = false;
                    this.submitSuccess = true;
                    // Optionally redirect after a delay
                    setTimeout(() => this.router.navigate(['/']), 5000);
                },
                error: (err) => {
                    this.isSubmitting = false;
                    console.error(err);
                }
            });
        } else {
            this.step4Form.markAllAsTouched();
        }
    }

    // --- Helpers for Template ---

    handleLevelChange(e: any) {
        const levelArray = this.step1Form.get('level')?.value as string[] || [];
        if (e.target.checked) {
            levelArray.push(e.target.value);
        } else {
            const index = levelArray.indexOf(e.target.value);
            if (index > -1) levelArray.splice(index, 1);
        }
        this.step1Form.get('level')?.setValue(levelArray);
    }
}
