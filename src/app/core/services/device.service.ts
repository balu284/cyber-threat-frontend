import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Device, LocalThreatEvent } from '../models/device.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private apiUrl = `${environment.apiUrl}/devices`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getUserDevices(): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/my-devices`, { headers: this.getHeaders() });
  }

  registerDevice(device: Partial<Device>): Observable<Device> {
    return this.http.post<Device>(`${this.apiUrl}/register`, device, { headers: this.getHeaders() });
  }

  deleteDevice(deviceId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${deviceId}`, { headers: this.getHeaders() });
  }

  updateDeviceStatus(deviceId: string, status: string): Observable<Device> {
    return this.http.patch<Device>(`${this.apiUrl}/${deviceId}/status`, { status }, { headers: this.getHeaders() });
  }

  getDeviceThreatEvents(deviceId: string): Observable<LocalThreatEvent[]> {
    return this.http.get<LocalThreatEvent[]>(`${this.apiUrl}/${deviceId}/threat-events`, { headers: this.getHeaders() });
  }

  getUserThreatEvents(): Observable<LocalThreatEvent[]> {
    return this.http.get<LocalThreatEvent[]>(`${this.apiUrl}/threat-events/my`, { headers: this.getHeaders() });
  }

  // ========== THREAT MANAGEMENT ==========

  // Delete single threat
  deleteThreat(threatId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/threats/${threatId}`, { headers: this.getHeaders() });
  }

  // Bulk delete multiple threats
  bulkDeleteThreats(threatIds: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/threats/bulk-delete`, { threatIds }, { headers: this.getHeaders() });
  }

  // Update single threat
  updateThreat(threatId: number, threatData: Partial<LocalThreatEvent>): Observable<any> {
    return this.http.put(`${this.apiUrl}/threats/${threatId}`, threatData, { headers: this.getHeaders() });
  }

  // Bulk resolve threats
  bulkResolveThreats(threatIds: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/threats/bulk-resolve`, { threatIds }, { headers: this.getHeaders() });
  }

  // Delete threats older than days
  deleteOldThreats(deviceId: string, days: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${deviceId}/threats/old?days=${days}`, { headers: this.getHeaders() });
  }
}