import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { GmailService, GmailSession } from '../../../../core/services/gmail.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { WebsocketService } from '../../../../core/services/websocket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-gmail-alerts',
  templateUrl: './gmail-alerts.component.html',
  styleUrls: ['./gmail-alerts.component.scss']
})
export class GmailAlertsComponent implements OnInit, OnDestroy {
  alerts: GmailSession[] = [];
  loading = false;
  private wsSubscription: Subscription = new Subscription();

  constructor(
    private gmailService: GmailService,
    private notification: NotificationService,
    private websocketService: WebsocketService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAlerts();
    this.subscribeToWebSocket();
  }

  ngOnDestroy(): void {
    this.wsSubscription.unsubscribe();
  }

  loadAlerts(): void {
    this.loading = true;
    this.gmailService.getUnverifiedSessions().subscribe({
      next: (sessions) => {
        this.alerts = sessions;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load alerts', err);
        this.notification.showError('Failed to load Gmail alerts');
        this.loading = false;
      }
    });
  }

  subscribeToWebSocket(): void {
    this.wsSubscription = this.websocketService.getGmailAlerts().subscribe({
      next: (alert: any) => {
        this.alerts.unshift(alert);
        this.notification.showWarning('New Gmail login detected!');
      }
    });
  }

  verifyDevice(session: GmailSession): void {
    this.gmailService.verifyDevice(session.id).subscribe({
      next: () => {
        this.notification.showSuccess('Device verified successfully');
        this.alerts = this.alerts.filter(a => a.id !== session.id);
      },
      error: (err) => {
        this.notification.showError('Failed to verify device');
      }
    });
  }

  blockDevice(session: GmailSession): void {
    if (confirm(`Are you sure you want to block this device?`)) {
      this.gmailService.blockDevice(session.id, 'User blocked').subscribe({
        next: () => {
          this.notification.showWarning('Device blocked');
          this.alerts = this.alerts.filter(a => a.id !== session.id);
        },
        error: (err) => {
          this.notification.showError('Failed to block device');
        }
      });
    }
  }

  getDeviceIcon(deviceType: string): string {
    switch(deviceType?.toLowerCase()) {
      case 'mobile': return 'smartphone';
      case 'tablet': return 'tablet_android';
      case 'desktop': return 'computer';
      default: return 'devices';
    }
  }

  getTimeAgo(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  }
}