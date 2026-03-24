import { Component, OnInit } from '@angular/core';
import { GmailService } from '../../../../core/services/gmail.service';
import { NotificationService } from '../../../../core/services/notification.service';

export interface GmailStatus {
  connected: boolean;
  email: string;
  monitoring: boolean;
}

@Component({
  selector: 'app-gmail-connect',
  templateUrl: './gmail-connect.component.html',
  styleUrls: ['./gmail-connect.component.scss']
})
export class GmailConnectComponent implements OnInit {
  status: GmailStatus = {
    connected: false,
    email: '',
    monitoring: false
  };
  
  loading = false;
  alertsCount = 0;

  constructor(
    private gmailService: GmailService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadStatus();
    this.loadAlertsCount();
  }

  loadStatus(): void {
    this.gmailService.getStatus().subscribe({
      next: (status) => {
        this.status = status;
      },
      error: (err) => {
        console.error('Failed to load Gmail status', err);
      }
    });
  }

  loadAlertsCount(): void {
    this.gmailService.getAlertsCount().subscribe({
      next: (response) => {
        this.alertsCount = response.count;
      },
      error: (err) => {
        console.error('Failed to load alerts count', err);
      }
    });
  }

  connectGmail(): void {
    this.loading = true;
    this.gmailService.getAuthUrl().subscribe({
      next: (response) => {
        window.location.href = response.url;
      },
      error: (err) => {
        this.notification.showError('Failed to initiate Gmail connection');
        this.loading = false;
      }
    });
  }

  disconnectGmail(): void {
    if (confirm('Are you sure you want to disconnect your Gmail account?')) {
      this.loading = true;
      this.gmailService.disconnectGmail().subscribe({
        next: () => {
          this.status.connected = false;
          this.status.email = '';
          this.status.monitoring = false;
          this.notification.showSuccess('Gmail disconnected successfully');
          this.loading = false;
        },
        error: (err) => {
          this.notification.showError('Failed to disconnect Gmail');
          this.loading = false;
        }
      });
    }
  }
}