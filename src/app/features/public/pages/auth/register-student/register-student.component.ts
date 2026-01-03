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
    step1Form!: FormGroup; // Identité & Contact
    step2Form!: FormGroup; // Scolaire & Orientation
    step3Form!: FormGroup; // Parents (Conditional)
    step4Form!: FormGroup; // Account & Docs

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
        // STEP 1: Identity & Contact
        this.step1Form = this.fb.group({
            lastName: ['', Validators.required],
            firstName: [''],
            birthDate: ['', [Validators.required, this.birthDateValidator.bind(this)]], // Custom validator for age
            gender: ['M'],
            nationality: ['Malagasy', Validators.required],

            address: ['', Validators.required],
            region: ['', Validators.required],
            city: ['', Validators.required],
            phone: ['', [Validators.required, Validators.pattern(/^[0-9+ ]{9,15}$/)]],
            email: ['', [Validators.required, Validators.email]]
        });

        // STEP 2: Academic & Orientation
        this.step2Form = this.fb.group({
            currentLevel: ['', Validators.required], // e.g. Terminale
            currentClass: [''],
            originEstablishment: ['', Validators.required],
            currentSchoolYear: ['2024-2025', Validators.required],
            diplomaPrepared: [''],

            formationGoal: ['', Validators.required]
        });

        // STEP 3: Parents (Validators added dynamically)
        this.step3Form = this.fb.group({
            parentFullName: [''],
            relationship: [''],
            parentPhone: [''],
            parentEmail: ['', Validators.email]
        });

        // STEP 4: Account & Validation
        this.step4Form = this.fb.group({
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
        this.updateParentValidators(); // Trigger validation update

        return null; // Valid date format logic assumed
    }

    updateParentValidators() {
        if (!this.step3Form) return;

        const controls = ['parentFullName', 'relationship', 'parentPhone'];

        if (this.isMinor) {
            controls.forEach(ctrl => this.step3Form.get(ctrl)?.setValidators(Validators.required));
        } else {
            controls.forEach(ctrl => this.step3Form.get(ctrl)?.clearValidators());
        }
        controls.forEach(ctrl => this.step3Form.get(ctrl)?.updateValueAndValidity());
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
            // If Minor skip check ? No, step 3 is dedicated to parent if minor.
            // If NOT minor, we might want to skip Step 3 or keep it optional?
            // Requirement says "Required if < 18". If >= 18, it's optional.
            // Let's keep the step but with optional fields (handled by updateParentValidators).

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
        if (this.step4Form.valid) {
            this.isSubmitting = true;

            // Construct payload (StudentRegistrationForm)
            const formData: any = {
                identity: this.step1Form.value,
                contact: {
                    address: this.step1Form.value.address, // mapping simplified
                    // ... map fields correctly
                },
                // ...
            };

            this.registrationService.submitStudent(formData).subscribe({
                next: (res) => {
                    this.isSubmitting = false;
                    this.submitSuccess = true;
                    setTimeout(() => this.router.navigate(['/']), 5000);
                },
                error: (err) => { this.isSubmitting = false; console.error(err); }
            });
        } else {
            this.step4Form.markAllAsTouched();
        }
    }

    onFileSelected(event: any, key: string) {
        const file = event.target.files[0];
        if (file) {
            this.files[key] = file.name;
        }
    }
}
