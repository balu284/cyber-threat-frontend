import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-callback',
  template: `
    <div class="callback-container">
      <mat-spinner diameter="50"></mat-spinner>
      <h2>Completing authentication...</h2>
      <p>Please wait...</p>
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
    }
  `]
})
export class CallbackComponent implements OnInit {
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}
  
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      
      if (code) {
        this.http.post(`${environment.apiUrl}/auth/callback`, { code })
          .subscribe({
            next: (response: any) => {
              localStorage.setItem('token', response.token);
              this.router.navigate(['/dashboard']);
            },
            error: () => {
              this.router.navigate(['/auth/login']);
            }
          });
      } else {
        this.router.navigate(['/auth/login']);
      }
    });
  }
}