import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    loginForm: FormGroup;
    isLoading = false;
    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.loginForm.valid) {
            this.isLoading = true;
            this.errorMessage = '';

            this.authService.login(this.loginForm.value).subscribe({
                next: (res) => {
                    this.isLoading = false;
                    if (res.success && res.user) {
                        // Redirect based on user role
                        switch (res.user.role) {
                            case 'ESTABLISHMENT':
                                this.router.navigate(['/establishment-dashboard']);
                                break;
                            case 'STUDENT':
                                this.router.navigate(['/student-dashboard']);
                                break;
                            case 'ADMIN':
                                this.router.navigate(['/admin-dashboard']);
                                break;
                            default:
                                this.router.navigate(['/']);
                        }
                    }
                },
                error: (err) => {
                    this.isLoading = false;
                    this.errorMessage = 'Identifiants incorrects. Veuillez réessayer.';
                }
            });
        } else {
            this.loginForm.markAllAsTouched();
        }
    }
}
