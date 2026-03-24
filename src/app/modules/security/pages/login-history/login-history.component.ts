import { Component, OnInit, OnDestroy } from '@angular/core';
import { SecurityService } from '../../../../core/services/security.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { AuthService } from '../../../../core/services/auth.service';
import { WebsocketService } from '../../../../core/services/websocket.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

export interface LoginSession {
  id: number;
  timestamp: string;
  ipAddress: string;
  deviceInfo: string;
  location: string;
  browser: string;
  os: string;
  status: 'CURRENT' | 'ACTIVE' | 'EXPIRED' | 'SUSPICIOUS' | 'BLOCKED';
  verified: boolean;
  suspicious: boolean;
  blocked: boolean;
  active: boolean;
  city: string;
  country: string;
  current?: boolean;
}

export interface GmailAlert {
  id: number;
  timestamp: string;
  deviceInfo: string;
  location: string;
  ipAddress: string;
  action: string;
  suspicious: boolean;
  read: boolean;
}

@Component({
  selector: 'app-login-history',
  templateUrl: './login-history.component.html',
  styleUrls: ['./login-history.component.scss']
})
export class LoginHistoryComponent implements OnInit, OnDestroy {
  // Login Sessions
  loginSessions: LoginSession[] = [];
  activeSessions: LoginSession[] = [];
  currentSession: LoginSession | null = null;
  
  // Gmail Alerts
  gmailAlerts: GmailAlert[] = [];
  unreadAlerts: number = 0;
  
  // UI States
  loading = true;
  loadingAlerts = true;
  activeTab: 'sessions' | 'alerts' = 'sessions';
  showFilters = false;
  filterStatus = 'ALL';
  searchText = '';
  
  // Stats
  stats = {
    totalLogins: 0,
    uniqueDevices: 0,
    uniqueLocations: 0,
    suspiciousCount: 0,
    blockedCount: 0,
    alertsToday: 0
  };
  
  private alertSubscription: Subscription | null = null;
  private sessionSubscription: Subscription | null = null;

  constructor(
    private securityService: SecurityService,
    private notificationService: NotificationService,
    public authService: AuthService,
    private websocketService: WebsocketService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSessions();
    this.loadGmailAlerts();
    this.subscribeToAlerts();
  }

  ngOnDestroy(): void {
    if (this.alertSubscription) {
      this.alertSubscription.unsubscribe();
    }
    if (this.sessionSubscription) {
      this.sessionSubscription.unsubscribe();
    }
  }

  // ========== DATA LOADING ==========

  loadSessions(): void {
    this.loading = true;
    console.log('🔍 Loading sessions...');
    
    this.securityService.getLoginSessions().subscribe({
      next: (response: any) => {
        console.log('✅ Sessions loaded:', response);
        
        // Handle the response format from your backend
        if (response) {
          this.loginSessions = response.sessions || [];
          this.activeSessions = response.activeSessions || [];
          this.currentSession = response.currentSession || null;
          
          // Calculate stats
          this.calculateStats();
        }
        
        this.loading = false;
      },
      error: (error: any) => {
        console.error('❌ Error loading sessions:', error);
        this.notificationService.showError('Failed to load login history');
        this.loading = false;
        
        // Initialize with empty arrays on error
        this.loginSessions = [];
        this.activeSessions = [];
        this.currentSession = null;
      }
    });
  }

  loadGmailAlerts(): void {
    this.loadingAlerts = true;
    
    this.securityService.getUnverifiedGmailSessions().subscribe({
      next: (alerts: any) => {
        console.log('📧 Gmail alerts loaded:', alerts);
        this.gmailAlerts = alerts || [];
        this.unreadAlerts = this.gmailAlerts.filter(a => !a.read).length;
        this.stats.alertsToday = this.gmailAlerts.length;
        this.loadingAlerts = false;
      },
      error: (error: any) => {
        console.error('❌ Error loading Gmail alerts:', error);
        this.gmailAlerts = [];
        this.unreadAlerts = 0;
        this.loadingAlerts = false;
      }
    });
  }

  subscribeToAlerts(): void {
    // Subscribe to real-time Gmail alerts via WebSocket
    this.websocketService.getGmailAlerts().subscribe({
      next: (alert: any) => {
        console.log('🔔 New Gmail alert received:', alert);
        
        // Add to alerts list
        const newAlert: GmailAlert = {
          id: alert.id || Date.now(),
          timestamp: alert.timestamp || new Date().toISOString(),
          deviceInfo: alert.deviceInfo || alert.device || 'Unknown device',
          location: alert.location || 'Unknown location',
          ipAddress: alert.ipAddress || alert.ip || 'Unknown IP',
          action: alert.action || 'GMAIL_ACCESS',
          suspicious: alert.suspicious !== false,
          read: false
        };
        
        this.gmailAlerts.unshift(newAlert);
        this.unreadAlerts++;
        this.stats.alertsToday++;
        
        // Show notification
        this.showNewLoginAlert(newAlert);
      },
      error: (error: any) => {
        console.error('WebSocket error:', error);
      }
    });
    
    // Subscribe to session updates
    this.websocketService.getLoginAlerts().subscribe({
      next: (alert: any) => {
        console.log('🔐 New login alert received:', alert);
        this.loadSessions(); // Refresh sessions
      },
      error: (error: any) => {
        console.error('WebSocket error:', error);
      }
    });
  }

  showNewLoginAlert(alert: GmailAlert): void {
    // Show toast notification
    this.notificationService.showWarning(
      `⚠️ New Gmail access from ${alert.location} on ${alert.deviceInfo}`
    );
  }

  // ========== ACTIONS ==========

  verifyAlert(alertId: number): void {
    this.securityService.verifyGmailDevice(alertId).subscribe({
      next: () => {
        const alert = this.gmailAlerts.find(a => a.id === alertId);
        if (alert) {
          alert.read = true;
          alert.suspicious = false;
          this.unreadAlerts--;
          this.notificationService.showSuccess('Device marked as trusted');
        }
      },
      error: (error: any) => {
        this.notificationService.showError('Failed to verify device');
      }
    });
  }

  blockDevice(alertId: number): void {
    if (confirm('Block this device? The user will be unable to access your Gmail from this device.')) {
      this.securityService.blockGmailDevice(alertId).subscribe({
        next: () => {
          const alert = this.gmailAlerts.find(a => a.id === alertId);
          if (alert) {
            alert.read = true;
            alert.suspicious = true;
            this.unreadAlerts--;
            this.notificationService.showSuccess('Device blocked successfully');
          }
        },
        error: (error: any) => {
          this.notificationService.showError('Failed to block device');
        }
      });
    }
  }

  terminateSession(sessionId: number): void {
    if (confirm('Are you sure you want to terminate this session?')) {
      this.securityService.terminateSession(sessionId).subscribe({
        next: () => {
          this.notificationService.showSuccess('Session terminated');
          this.loadSessions();
        },
        error: (error: any) => {
          this.notificationService.showError('Failed to terminate session');
        }
      });
    }
  }

  blockSessionDevice(sessionId: number): void {
    if (confirm('Block this device? The user will be unable to login from this device again.')) {
      this.securityService.blockDevice(sessionId).subscribe({
        next: () => {
          this.notificationService.showSuccess('Device blocked');
          this.loadSessions();
        },
        error: (error: any) => {
          this.notificationService.showError('Failed to block device');
        }
      });
    }
  }

  terminateAllOtherSessions(): void {
    if (confirm('This will log you out from all other devices. Continue?')) {
      this.securityService.terminateAllOtherSessions().subscribe({
        next: () => {
          this.notificationService.showSuccess('All other sessions terminated');
          this.loadSessions();
        },
        error: (error: any) => {
          this.notificationService.showError('Failed to terminate sessions');
        }
      });
    }
  }

  markAllAlertsAsRead(): void {
    this.gmailAlerts.forEach(alert => alert.read = true);
    this.unreadAlerts = 0;
    this.notificationService.showInfo('All alerts marked as read');
  }

  refreshData(): void {
    this.loadSessions();
    this.loadGmailAlerts();
    this.notificationService.showInfo('Refreshing data...');
  }

  // ========== UI HELPERS ==========

  calculateStats(): void {
    this.stats.totalLogins = this.loginSessions.length;
    this.stats.uniqueDevices = new Set(this.loginSessions.map(s => s.deviceInfo)).size;
    this.stats.uniqueLocations = new Set(this.loginSessions.map(s => s.location)).size;
    this.stats.suspiciousCount = this.loginSessions.filter(s => s.suspicious).length;
    this.stats.blockedCount = this.loginSessions.filter(s => s.blocked).length;
  }

  get filteredSessions(): LoginSession[] {
    return this.loginSessions.filter(session => {
      // Status filter
      if (this.filterStatus !== 'ALL' && session.status !== this.filterStatus) {
        return false;
      }
      
      // Search filter
      if (this.searchText) {
        const searchLower = this.searchText.toLowerCase();
        return (session.location?.toLowerCase().includes(searchLower) ||
                session.deviceInfo?.toLowerCase().includes(searchLower) ||
                session.ipAddress?.includes(this.searchText) ||
                session.city?.toLowerCase().includes(searchLower) ||
                session.country?.toLowerCase().includes(searchLower));
      }
      
      return true;
    });
  }

  get filteredAlerts(): GmailAlert[] {
    return this.gmailAlerts.filter(alert => {
      if (this.searchText) {
        const searchLower = this.searchText.toLowerCase();
        return alert.location?.toLowerCase().includes(searchLower) ||
               alert.deviceInfo?.toLowerCase().includes(searchLower) ||
               alert.ipAddress?.includes(this.searchText);
      }
      return true;
    });
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'CURRENT': return 'flash_on';
      case 'ACTIVE': return 'check_circle';
      case 'EXPIRED': return 'history';
      case 'SUSPICIOUS': return 'warning';
      case 'BLOCKED': return 'block';
      default: return 'help';
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'CURRENT': return '#4caf50';
      case 'ACTIVE': return '#2196f3';
      case 'EXPIRED': return '#9e9e9e';
      case 'SUSPICIOUS': return '#f44336';
      case 'BLOCKED': return '#ff9800';
      default: return '#9e9e9e';
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'CURRENT': return 'current';
      case 'ACTIVE': return 'active';
      case 'EXPIRED': return 'expired';
      case 'SUSPICIOUS': return 'suspicious';
      case 'BLOCKED': return 'blocked';
      default: return '';
    }
  }

  getCountryFlag(country: string): string {
    const flags: any = {
      'India': '🇮🇳',
      'United States': '🇺🇸',
      'United Kingdom': '🇬🇧',
      'Canada': '🇨🇦',
      'Australia': '🇦🇺',
      'Germany': '🇩🇪',
      'France': '🇫🇷',
      'Japan': '🇯🇵',
      'China': '🇨🇳',
      'Russia': '🇷🇺',
      'Brazil': '🇧🇷',
      'South Africa': '🇿🇦',
      'Local Network': '🏠',
      'Unknown': '🌍'
    };
    return flags[country] || '🌍';
  }

  getDeviceIcon(deviceInfo: string): string {
    const info = deviceInfo?.toLowerCase() || '';
    if (info.includes('iphone') || info.includes('ipad')) return 'phone_iphone';
    if (info.includes('android')) return 'android';
    if (info.includes('windows')) return 'laptop_windows';
    if (info.includes('mac')) return 'laptop_mac';
    if (info.includes('linux')) return 'computer';
    return 'devices';
  }

  formatTimeAgo(timestamp: string): string {
    if (!timestamp) return 'Unknown';
    
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  }

  isCurrentSession(session: LoginSession): boolean {
    return this.currentSession?.id === session.id;
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  clearFilters(): void {
    this.filterStatus = 'ALL';
    this.searchText = '';
  }

  switchTab(tab: 'sessions' | 'alerts'): void {
    this.activeTab = tab;
  }
}