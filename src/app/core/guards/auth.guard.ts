import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.checkLogin(state.url);
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.checkLogin(state.url);
  }

  private checkLogin(url: string): boolean {
    // Get token from auth service
    const token = this.authService.getToken();

    // Check if token exists and is valid
    if (token && token !== 'null' && token !== 'undefined') {
      console.log('✅ AuthGuard - User authenticated, accessing:', url);
      return true;
    }

    // Prevent infinite redirect loop
    if (url.includes('/auth/login')) {
      return true;
    }

    console.log('🔐 AuthGuard - User not authenticated, redirecting to login. Target URL:', url);
    
    // Store the attempted URL and redirect to login
    this.router.navigate(['/auth/login'], {
      queryParams: { returnUrl: url }
    });

    return false;
  }
}