import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { RegistrationService } from '../../../../../core/services/registration.service';
import { StudentRegistrationForm } from '../../../../../core/models/registration.model';

@Component({
    selector: 'app-register-student',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './register-student.component.html',
    styleUrls: ['./register-student.component.scss']
})
export class RegisterStudentComponent implements OnInit {
    currentStep = 1;
    totalSteps = 4;
    isSubmitting = false;
    submitSuccess = false;
    isMinor = false; // To track if student is < 18

    // Forms
    identityForm!: FormGroup; // Step 1
    contactForm!: FormGroup;  // Step 2
    academicForm!: FormGroup; // Step 3
    accountForm!: FormGroup;  // Step 4
    // Parents info is merged into academic/contact or kept separate? 
    // In HTML step 3 (Academic) covers parents if minor.
    // Let's create a dedicated group for parents within step 3 or separate.
    // Based on HTML redesign: Step 3 has Academic + Parent (conditional).
    // Let's keep parent controls in academicForm for simplicity.

    files: { [key: string]: string } = {};

    constructor(
        private fb: FormBuilder,
        private registrationService: RegistrationService,
        private router: Router
    ) { }

    ngOnInit() {
        this.initForms();
    }

    initForms() {
        // STEP 1: Identity
        this.identityForm = this.fb.group({
            lastName: ['', Validators.required],
            firstName: [''],
            birthDate: ['', [Validators.required, this.birthDateValidator.bind(this)]],
            gender: ['M'], // Hidden in UI but required? Default is M.
            nationality: ['Malagasy', Validators.required]
        });

        // STEP 2: Contact
        this.contactForm = this.fb.group({
            address: ['', Validators.required],
            region: ['', Validators.required],
            city: ['', Validators.required],
            phone: ['', [Validators.required, Validators.pattern(/^[0-9+ ]{9,15}$/)]],
            email: ['', [Validators.required, Validators.email]]
        });

        // STEP 3: Academic & Parents
        this.academicForm = this.fb.group({
            currentLevel: ['', Validators.required],
            currentClass: [''],
            originEstablishment: ['', Validators.required],
            currentSchoolYear: ['2024-2025'],
            diplomaPrepared: [''],
            formationGoal: ['', Validators.required],

            // Parent fields (conditional validators managed dynamically)
            parentFullName: [''],
            relationship: ['Père'],
            parentPhone: [''],
            parentEmail: ['', Validators.email]
        });

        // STEP 4: Account
        this.accountForm = this.fb.group({
            accountEmail: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(8)]],
            confirmPassword: ['', Validators.required],
            termsAccepted: [false, Validators.requiredTrue],
            declarationHonor: [false, Validators.requiredTrue]
        }, { validators: this.passwordMatchValidator });
    }

    // --- Validators ---

    birthDateValidator(control: AbstractControl): ValidationErrors | null {
        if (!control.value) return null;

        const birthDate = new Date(control.value);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        this.isMinor = age < 18;
        this.updateParentValidators();

        return null;
    }

    updateParentValidators() {
        if (!this.academicForm) return;

        const controls = ['parentFullName', 'relationship', 'parentPhone'];

        if (this.isMinor) {
            controls.forEach(ctrl => this.academicForm.get(ctrl)?.setValidators(Validators.required));
        } else {
            controls.forEach(ctrl => this.academicForm.get(ctrl)?.clearValidators());
        }
        controls.forEach(ctrl => this.academicForm.get(ctrl)?.updateValueAndValidity());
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

        switch (this.currentStep) {
            case 1: currentForm = this.identityForm; break;
            case 2: currentForm = this.contactForm; break;
            case 3: currentForm = this.academicForm; break;
            default: return;
        }

        if (currentForm.valid) {
            this.currentStep++;
            window.scrollTo(0, 0);
        } else {
            currentForm.markAllAsTouched();
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            window.scrollTo(0, 0);
        }
    }

    // --- Submissions ---
    submitRegistration() {
        if (this.accountForm.valid) {
            this.isSubmitting = true;

            // Flatten data for API
            const formData: any = {
                identity: this.identityForm.value,
                contact: this.contactForm.value,
                academic: this.academicForm.value,
                account: this.accountForm.value
            };
            // Note: Adjust mapping to match backend model exactly if needed


            this.registrationService.submitStudent(formData).subscribe({
                next: (res) => {
                    this.isSubmitting = false;
                    this.submitSuccess = true;
                    setTimeout(() => this.router.navigate(['/']), 5000);
                },
                error: (err) => { this.isSubmitting = false; console.error(err); }
            });
        } else {
            this.accountForm.markAllAsTouched();
        }
    }

    onFileSelected(event: any, key: string) {
        const file = event.target.files[0];
        if (file) {
            this.files[key] = file.name;
        }
    }
}
