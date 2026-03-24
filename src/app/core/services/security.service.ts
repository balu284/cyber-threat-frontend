import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SecurityService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getLoginSessions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/sessions`, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      })
    }).pipe(
      catchError(error => {
        console.error('Error loading sessions:', error);
        return of({ 
          sessions: [], 
          activeSessions: [], 
          currentSession: null,
          error: error.message 
        });
      })
    );
  }

  getUnverifiedGmailSessions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/gmail/sessions/unverified`).pipe(
      catchError(error => {
        console.error('Error loading Gmail alerts:', error);
        return of([]);
      })
    );
  }

  verifyGmailDevice(sessionId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/gmail/sessions/${sessionId}/verify`, {});
  }

  blockGmailDevice(sessionId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/gmail/sessions/${sessionId}/block`, {});
  }

  terminateSession(sessionId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/sessions/${sessionId}/terminate`, {});
  }

  blockDevice(sessionId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/sessions/${sessionId}/block`, {});
  }

  terminateAllOtherSessions(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/sessions/terminate-all`, {});
  }
}