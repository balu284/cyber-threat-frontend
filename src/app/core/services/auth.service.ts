import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { RegisterRequest, LoginRequest, LoginResponse, RefreshTokenResponse, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private usersApiUrl = `${environment.apiUrl}/users`;
  private gmailApiUrl = `${environment.apiUrl}/gmail`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }
  
  private refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  private isRefreshing = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  // Auth Methods
  updateAuthState(isAuthenticated: boolean): void {
    if (!isAuthenticated) {
      this.currentUserSubject.next(null);
    }
  }

  setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
  }

  getUserInfo(): Observable<User> {
    return this.http.get<User>(`${this.usersApiUrl}/me`).pipe(
      tap(user => {
        console.log('✅ User info fetched:', user);
        this.currentUserSubject.next(user);
        localStorage.setItem('user', JSON.stringify(user));
      }),
      catchError(error => {
        console.error('❌ Failed to fetch user info:', error);
        return throwError(error);
      })
    );
  }

  register(payload: RegisterRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, payload)
      .pipe(
        tap(response => {
          console.log('✅ Registration successful, token received');
          this.storeAuthData(response);
          this.loadUserFromToken(response.token);
        })
      );
  }

  getGoogleLoginUrl(): Observable<any> {
    return this.http.get(`${this.apiUrl}/google/url`);
  }

  handleGoogleSuccess(code: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/oauth2/success`, { code })
      .pipe(
        tap(response => {
          console.log('✅ Google OAuth successful, token received');
          this.storeAuthData(response);
          this.loadUserFromToken(response.token);
        })
      );
  }

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, loginRequest)
      .pipe(
        tap(response => {
          console.log('✅ Login successful, token received');
          this.storeAuthData(response);
          this.loadUserFromToken(response.token);
        })
      );
  }

  refreshToken(): Observable<RefreshTokenResponse> {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post<RefreshTokenResponse>(`${this.apiUrl}/refresh`, { refreshToken })
      .pipe(
        tap(response => {
          console.log('🔄 Token refreshed successfully');
          localStorage.setItem('token', response.token);
          if (response.refreshToken) {
            localStorage.setItem('refreshToken', response.refreshToken);
          }
          this.refreshTokenSubject.next(response.token);
        })
      );
  }

  logout(): void {
    console.log('👋 Logging out, clearing storage');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    if (this.isTokenExpired(token)) {
      console.log('⚠️ Token expired');
      return false;
    }
    
    return true;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  getTokenWithBearer(): string | null {
    const token = this.getToken();
    return token ? `Bearer ${token}` : null;
  }

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000;
      return Date.now() >= expiry;
    } catch (e) {
      return true;
    }
  }

  getTokenExpiryTime(token: string): number {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000;
    } catch (e) {
      return 0;
    }
  }

  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN');
  }

  // ========== GMAIL RELATED METHODS ==========
  
  /**
   * Get Gmail OAuth URL to connect account
   */
  getGmailAuthUrl(): Observable<{ authUrl: string }> {
    return this.http.get<{ authUrl: string }>(`${this.gmailApiUrl}/auth-url`);
  }

  /**
   * Get Gmail connection status
   */
  getGmailStatus(): Observable<{
    connected: boolean;
    email: string;
    accessCount: number;
    suspiciousAttempts: number;
    lastAccess: string | null;
  }> {
    return this.http.get<{
      connected: boolean;
      email: string;
      accessCount: number;
      suspiciousAttempts: number;
      lastAccess: string | null;
    }>(`${this.gmailApiUrl}/status`);
  }

  /**
   * Get all Gmail sessions
   */
  getGmailSessions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.gmailApiUrl}/sessions`);
  }

  /**
   * Get unverified Gmail sessions (alerts)
   */
  getUnverifiedGmailSessions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.gmailApiUrl}/sessions/unverified`);
  }

  /**
   * Verify a Gmail device
   */
  verifyGmailDevice(sessionId: number): Observable<any> {
    return this.http.post(`${this.gmailApiUrl}/sessions/${sessionId}/verify`, {});
  }

  /**
   * Block a Gmail device
   */
  blockGmailDevice(sessionId: number, reason?: string): Observable<any> {
    return this.http.post(`${this.gmailApiUrl}/sessions/${sessionId}/block`, { reason });
  }

  /**
   * Disconnect Gmail
   */
  disconnectGmail(): Observable<any> {
    return this.http.post(`${this.gmailApiUrl}/disconnect`, {});
  }

  /**
   * Handle Gmail callback after OAuth
   */
  handleGmailCallback(code: string): Observable<any> {
    return this.http.post(`${this.gmailApiUrl}/callback`, { code });
  }

  // Dashboard Stats
  getDashboardStats(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/dashboard/stats`);
  }

  // Threat Methods
  getRecentThreats(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/threat-intelligence/recent`);
  }

  private storeAuthData(response: LoginResponse): void {
    console.log('💾 Storing auth data');
    localStorage.setItem('token', response.token);
    if (response.refreshToken) {
      localStorage.setItem('refreshToken', response.refreshToken);
    }
    localStorage.setItem('user', JSON.stringify({
      id: response.id,
      username: response.username,
      email: response.email,
      role: response.role
    }));
  }

  private loadUserFromStorage(): void {
    const userData = localStorage.getItem('user');
    const token = this.getToken();

    if (userData && token && !this.isTokenExpired(token)) {
      console.log('📂 Loaded user from storage');
      this.currentUserSubject.next(JSON.parse(userData));
    } else if (token && this.isTokenExpired(token)) {
      console.log('⚠️ Token expired on load');
      this.logout();
    }
  }

  private loadUserFromToken(token: string): void {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        console.log('📂 Loaded user from token');
        this.currentUserSubject.next(JSON.parse(userData));
      }
    } catch (error) {
      console.error('❌ Error loading user from token:', error);
    }
  }

  public onRefreshToken(): Observable<string | null> {
    return this.refreshTokenSubject.asObservable();
  }

  public setIsRefreshing(value: boolean): void {
    this.isRefreshing = value;
  }

  public getIsRefreshing(): boolean {
    return this.isRefreshing;
  }
}