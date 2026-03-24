import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { RegisterRequest, LoginResponse } from '../../../../core/models/user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid || this.loading) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const payload: RegisterRequest = this.registerForm.value;

    this.authService.register(payload).subscribe({
      next: (response: LoginResponse) => {
        this.notificationService.showSuccess('Registration successful!');
        this.router.navigate(['/dashboard']);
      },
      error: (error: any) => {
        console.error('Registration error:', error);
        this.notificationService.showError(
          error?.error?.message || 'Registration failed'
        );
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}