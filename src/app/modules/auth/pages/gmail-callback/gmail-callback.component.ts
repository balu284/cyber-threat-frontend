import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-gmail-callback',
  template: `
    <div class="callback-container">
      <mat-spinner diameter="50"></mat-spinner>
      <h2>Connecting Gmail...</h2>
      <p>Please wait while we set up Gmail monitoring.</p>
    </div>
  `,
  styles: [`
    .callback-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      gap: 1rem;
      background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
      color: white;
    }
  `]
})
export class GmailCallbackComponent implements OnInit {
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}
  
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      
      if (code) {
        // Exchange code for token
        this.http.post(`${environment.apiUrl}/auth/gmail/callback`, { code })
          .subscribe({
            next: (response: any) => {
              console.log('✅ Gmail connected successfully');
              this.router.navigate(['/security/gmail-alerts'], {
                queryParams: { connected: 'true' }
              });
            },
            error: (error) => {
              console.error('❌ Gmail connection failed:', error);
              this.router.navigate(['/settings'], {
                queryParams: { error: 'gmail_connection_failed' }
              });
            }
          });
      } else {
        this.router.navigate(['/settings']);
      }
    });
  }
}