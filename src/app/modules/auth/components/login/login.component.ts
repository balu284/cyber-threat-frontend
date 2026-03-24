import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { LoginResponse } from '../../../../core/models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  hidePassword = true;
  returnUrl: string = '/dashboard';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
    console.log('📌 LoginComponent - Return URL:', this.returnUrl);
    
    // Check if already logged in - use setTimeout to avoid expression changed error
    if (this.authService.isAuthenticated()) {
      console.log('✅ Already logged in, redirecting to:', this.returnUrl);
      setTimeout(() => {
        this.router.navigateByUrl(this.returnUrl);
      });
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const formData = this.loginForm.value;

    this.authService.login(formData).subscribe({
      next: (response: LoginResponse) => {
        this.notificationService.showSuccess('Login successful!');
        console.log('🚀 Redirecting to:', this.returnUrl);
        setTimeout(() => {
          this.router.navigateByUrl(this.returnUrl);
        });
      },
      error: (error: any) => {
        console.error('❌ Login error:', error);
        this.errorMessage = error.error?.message || 'Login failed. Please check your credentials.';
        this.notificationService.showError(this.errorMessage);
        this.loading = false;
      }
    });
  }

  loginWithGoogle(): void {
    console.log('🔄 Redirecting to Google OAuth...');
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}