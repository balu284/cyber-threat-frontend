import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();
    
    // Log the request
    console.log(`🔑 ${req.method} request to: ${req.url}`);
    
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('❌ HTTP Error:', {
          url: error.url,
          status: error.status,
          statusText: error.statusText,
          error: error.error
        });
        
        if (error.status === 401) {
          console.log('🔒 401 Unauthorized - Checking if token exists');
          
          // Check if this is a Gmail endpoint
          if (error.url?.includes('/api/gmail/')) {
            console.log('📧 Gmail endpoint returned 401 - This is expected if Gmail not connected');
            // Don't logout for Gmail 401 errors
            return throwError(error);
          }
          
          // For non-Gmail 401 errors, logout
          console.log('🚪 Logging out due to 401 error');
          this.authService.logout();
        }
        
        return throwError(error);
      })
    );
  }
}