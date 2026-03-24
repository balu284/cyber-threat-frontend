import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Added for pipes and directives
import { AgentService, AgentStatus } from '../../../../core/services/agent.service';

@Component({
  selector: 'app-agent-status',
  standalone: true,
  imports: [CommonModule], // Added CommonModule for ngIf and date pipe
  template: `
    <div class="agent-status-card">
      <h3>🛡️ Threat Agent</h3>
      
      <div *ngIf="status" class="status-info">
        <div class="status-item">
          <strong>Status:</strong> 
          <span [ngClass]="{'connected': status.connected, 'disconnected': !status.connected}">
            {{ status.connected ? '✅ Active' : '❌ Inactive' }}
          </span>
        </div>
        
        <div class="status-item">
          <strong>Agent ID:</strong> {{ status.agentId || 'N/A' }}
        </div>
        
        <div class="status-item">
          <strong>Last Seen:</strong> {{ status.lastSeen | date:'medium' }}
        </div>
        
        <div class="status-item">
          <strong>Threats:</strong> 
          <span class="threat-count">{{ status.threatCount }}</span>
        </div>
      </div>
      
      <div *ngIf="!status" class="loading">
        <p>Loading agent status...</p>
      </div>
      
      <button (click)="refresh()">🔄 Refresh</button>
      
      <div *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </div>
    </div>
  `,
  styles: [`
    .agent-status-card {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      border: 1px solid #ddd;
      margin: 10px;
    }
    .connected { 
      color: green; 
      font-weight: bold;
    }
    .disconnected { 
      color: red; 
      font-weight: bold;
    }
    .threat-count {
      background: #ff4444;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
      font-weight: bold;
      margin-left: 5px;
    }
    .status-item {
      margin: 8px 0;
      display: flex;
      justify-content: space-between;
    }
    strong {
      color: #333;
    }
    button {
      margin-top: 15px;
      padding: 8px 16px;
      background: #1976d2;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:hover {
      background: #1565c0;
    }
    .loading {
      color: #666;
      font-style: italic;
      margin: 10px 0;
    }
    .error {
      color: #d32f2f;
      background: #ffebee;
      padding: 10px;
      border-radius: 4px;
      margin-top: 10px;
      border: 1px solid #ffcdd2;
    }
  `]
})
export class AgentStatusComponent implements OnInit {
  status?: AgentStatus;
  errorMessage: string = '';
  isLoading: boolean = true;
  
  constructor(private agentService: AgentService) {}
  
  ngOnInit() {
    this.refresh();
  }
  
  refresh() {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.agentService.getAgentStatus().subscribe({
      next: (data) => {
        this.status = data;
        this.isLoading = false;
        console.log('Agent status loaded:', data);
      },
      error: (err) => {
        console.error('Failed to get agent status:', err);
        this.errorMessage = `Error: ${err.message || 'Cannot connect to backend'}`;
        this.isLoading = false;
        
        // Fallback mock data for testing
        this.status = {
          connected: false,
          lastSeen: new Date().toISOString(),
          threatCount: 0,
          agentId: 'offline-agent'
        };
      }
    });
  }
}