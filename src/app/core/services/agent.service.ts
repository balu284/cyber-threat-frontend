import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AgentStatus {
  connected: boolean;
  lastSeen: string;
  threatCount: number;
  agentId: string;
}

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private apiUrl = 'http://localhost:8080/api/agent';
  
  constructor(private http: HttpClient) {}
  
  getAgentStatus(): Observable<AgentStatus> {
    return this.http.get<AgentStatus>(`${this.apiUrl}/status`);
  }
  
  getThreatReports(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reports`);
  }
}