import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';
import { WebsocketService } from '../../../core/services/websocket.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  recentAlerts: any[] = [];
  unreadAlertCount = 0;
  hasUnreadAlerts = false;
  private alertSubscription: Subscription | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private websocketService: WebsocketService,
    private notificationService: NotificationService
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {
    this.loadStoredAlerts();
    this.subscribeToAlerts();
  }

  ngOnDestroy(): void {
    if (this.alertSubscription) {
      this.alertSubscription.unsubscribe();
    }
  }

  loadStoredAlerts(): void {
    // Load alerts from localStorage
    const stored = localStorage.getItem('loginAlerts');
    if (stored) {
      this.recentAlerts = JSON.parse(stored);
      this.updateAlertCounts();
    }
  }

  subscribeToAlerts(): void {
    this.alertSubscription = this.websocketService.getLoginAlerts().subscribe({
      next: (alert) => {
        console.log('🔔 New alert received:', alert);
        
        // Add to recent alerts
        this.recentAlerts.unshift({
          ...alert,
          read: false,
          timestamp: new Date().toISOString()
        });
        
        // Keep only last 20 alerts
        if (this.recentAlerts.length > 20) {
          this.recentAlerts.pop();
        }
        
        this.updateAlertCounts();
        this.saveAlerts();
        
        // Show browser notification
        this.showBrowserNotification(alert);
        
        // Show toast notification
        if (alert.suspicious) {
          this.notificationService.showWarning(
            `New login detected from ${alert.location} on ${alert.device}`
          );
        } else {
          this.notificationService.showInfo(
            `New login from ${alert.location}`
          );
        }
      },
      error: (error) => {
        console.error('WebSocket error:', error);
      }
    });
  }

  showBrowserNotification(alert: any): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🔐 New Login Alert', {
        body: `${alert.suspicious ? '⚠️ ' : ''}Login from ${alert.location} on ${alert.device}`,
        icon: '/assets/icons/icon-128x128.png',
        requireInteraction: alert.suspicious
      });
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
  }

  updateAlertCounts(): void {
    this.unreadAlertCount = this.recentAlerts.filter(a => !a.read).length;
    this.hasUnreadAlerts = this.unreadAlertCount > 0;
  }

  saveAlerts(): void {
    localStorage.setItem('loginAlerts', JSON.stringify(this.recentAlerts));
  }

  markAsRead(alert: any): void {
    alert.read = true;
    this.updateAlertCounts();
    this.saveAlerts();
  }

  markAllAsRead(): void {
    this.recentAlerts.forEach(alert => alert.read = true);
    this.updateAlertCounts();
    this.saveAlerts();
  }

  checkNotifications(): void {
    // This method is called when notification bell is clicked
    // You can add any logic here if needed
  }

  navigateToLoginHistory(): void {
    this.router.navigate(['/security/login-history']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}