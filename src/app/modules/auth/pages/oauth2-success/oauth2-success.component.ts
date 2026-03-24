import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service'; // Fixed: 4 levels up
import { User } from '../../../../core/models/user.model'; // Fixed: 4 levels up

@Component({
  selector: 'app-oauth2-success',
  template: `
    <div class="oauth-success-container">
      <mat-spinner diameter="50"></mat-spinner>
      <h2>Completing Google Sign-in...</h2>
      <p>Please wait while we securely log you in.</p>
    </div>
  `,
  styles: [`
    .oauth-success-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      gap: 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 500;
    }
    p {
      margin: 0;
      opacity: 0.9;
      font-size: 16px;
    }
  `]
})
export class OAuth2SuccessComponent implements OnInit {
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}
  
  ngOnInit(): void {
    console.log('✅ OAuth2SuccessComponent loaded');
    
    this.route.queryParams.subscribe((params: any) => {
      const token = params['token'];
      
      console.log('📦 Token received:', token ? 'Yes' : 'No');
      console.log('🔍 Full URL:', window.location.href);
      
      if (token) {
        // Store token
        localStorage.setItem('token', token);
        console.log('✅ Token stored successfully');
        
        // Update authentication state
        this.authService.updateAuthState(true);
        
        // Try to get user info
        this.authService.getUserInfo().subscribe({
          next: (user: User) => {
            console.log('✅ User info loaded:', user);
            localStorage.setItem('user', JSON.stringify(user));
            this.authService.setCurrentUser(user);
            
            console.log('🎉 Google Sign-In successful! Redirecting to dashboard...');
            
            // Redirect to dashboard
            setTimeout(() => {
              this.router.navigate(['/dashboard']);
            }, 1000);
          },
          error: (error: any) => {
            console.warn('⚠️ Could not fetch user info, but token is stored');
            console.log('🎉 Google Sign-In successful! Redirecting to dashboard...');
            
            // Still redirect to dashboard even if user info fails
            setTimeout(() => {
              this.router.navigate(['/dashboard']);
            }, 1000);
          }
        });
      } else {
        console.error('❌ No token found in URL');
        console.log('⚠️ Redirecting to login page...');
        
        setTimeout(() => {
          this.router.navigate(['/auth/login']);
        }, 2000);
      }
    });
  }
}