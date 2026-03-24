import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GmailSession {
  id: number;
  deviceId: string;
  deviceName: string;
  deviceType: string;
  operatingSystem: string;
  browser: string;
  ipAddress: string;
  location: string;
  city: string;
  country: string;
  firstSeen: string;
  lastSeen: string;
  verified: boolean;
  blocked: boolean;
}

export interface GmailStatus {
  connected: boolean;
  email: string;
  monitoring: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GmailService {
  private apiUrl = `${environment.apiUrl}/gmail`;

  constructor(private http: HttpClient) { }

  // Get Google OAuth URL
  getAuthUrl(): Observable<{ url: string }> {
    return this.http.get<{ url: string }>(`${this.apiUrl}/auth-url`);
  }

  // Handle OAuth callback
  handleCallback(code: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/callback`, { code });
  }

  // Get all Gmail sessions
  getSessions(): Observable<GmailSession[]> {
    return this.http.get<GmailSession[]>(`${this.apiUrl}/sessions`);
  }

  // Get unverified sessions (alerts)
  getUnverifiedSessions(): Observable<GmailSession[]> {
    return this.http.get<GmailSession[]>(`${this.apiUrl}/sessions/unverified`);
  }

  // Verify a device
  verifyDevice(sessionId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/sessions/${sessionId}/verify`, {});
  }

  // Block a device
  blockDevice(sessionId: number, reason?: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/sessions/${sessionId}/block`, { reason });
  }

  // Disconnect Gmail
  disconnectGmail(): Observable<any> {
    return this.http.post(`${this.apiUrl}/disconnect`, {});
  }

  // Get Gmail connection status
  getStatus(): Observable<GmailStatus> {
    return this.http.get<GmailStatus>(`${this.apiUrl}/status`);
  }

  // Get alerts count
  getAlertsCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}/alerts/count`);
  }
}