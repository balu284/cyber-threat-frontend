import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ChartConfiguration, ChartData } from 'chart.js';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { WebsocketService } from '../../../../core/services/websocket.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { AuthService } from '../../../../core/services/auth.service'; // Add this import
import { GlobalThreatIndicator, ThreatSeverity } from '../../../../core/models/threat.model';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss']
})
export class DashboardPageComponent implements OnInit, OnDestroy {
  public ThreatSeverity = ThreatSeverity;
  
  currentDate = new Date();
  
  threatStats: any = {
    totalThreats: 0,
    ipThreats: 0,
    domainThreats: 0,
    urlThreats: 0,
    hashThreats: 0,
    emailThreats: 0,
    criticalThreats: 0,
    highThreats: 0,
    mediumThreats: 0,
    lowThreats: 0
  };
  
  recentThreats: GlobalThreatIndicator[] = [];
  loading = true;
  private subscriptions = new Subscription();

  // ========== NEW: Gmail Properties ==========
  isGmailConnected = false;
  gmailEmail = '';
  gmailAccessCount = 0;
  suspiciousAttempts = 0;
  lastGmailAccess: Date | null = null;
  gmailAlerts: any[] = [];

  // Chart Data - Initialize with empty data
  public threatTypeChartData: ChartData<'doughnut'> = {
    labels: ['No Data'],
    datasets: [{
      data: [1],
      backgroundColor: ['#e0e0e0'],
      borderWidth: 2,
      borderColor: '#fff',
      hoverOffset: 8
    }]
  };

  public severityChartData: ChartData<'pie'> = {
    labels: ['No Data'],
    datasets: [{
      data: [1],
      backgroundColor: ['#e0e0e0'],
      borderWidth: 2,
      borderColor: '#fff',
      hoverOffset: 8
    }]
  };

  public timelineChartData: ChartData<'line'> = {
    labels: this.getLast7Days(),
    datasets: [{
      label: 'Threats Detected',
      data: [0, 0, 0, 0, 0, 0, 0],
      fill: true,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#fff',
      pointRadius: 4,
      pointHoverRadius: 6,
      pointHoverBackgroundColor: '#3b82f6'
    }]
  };

  public chartOptions: ChartConfiguration<'doughnut' | 'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed;
            const total = (context.dataset.data as number[]).reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  public timelineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 10,
          precision: 0,
          color: '#64748b'
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#64748b'
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8
      }
    }
  };

  constructor(
    private threatIntelService: ThreatIntelService,
    private websocketService: WebsocketService,
    private notificationService: NotificationService,
    private authService: AuthService // Add this
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.loadGmailStatus(); // Add this
    this.setupWebSocketListeners();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private getLast7Days(): string[] {
    const labels = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    return labels;
  }

  private loadDashboardData(): void {
    this.loading = true;

    // Load threat statistics
    this.subscriptions.add(
      this.threatIntelService.getThreatStats().subscribe({
        next: (response) => {
          console.log('Threat stats loaded:', response);
          if (response && response.statistics) {
            this.threatStats = response.statistics;
            this.updateChartsWithRealData();
          } else {
            this.setEmptyChartData();
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Failed to load threat statistics:', error);
          this.setEmptyChartData();
          this.loading = false;
        }
      })
    );

    // Load recent threats
    this.subscriptions.add(
      this.threatIntelService.getActiveThreats(0, 50).subscribe({
        next: (response) => {
          console.log('Recent threats loaded:', response);
          this.recentThreats = response.threats || response || [];
        },
        error: (error) => {
          console.error('Failed to load recent threats:', error);
          this.recentThreats = [];
        }
      })
    );
  }

  // ========== NEW: Gmail Methods ==========
  loadGmailStatus(): void {
    this.subscriptions.add(
      this.authService.getGmailStatus().subscribe({
        next: (status) => {
          this.isGmailConnected = status.connected;
          this.gmailEmail = status.email;
          this.gmailAccessCount = status.accessCount;
          this.suspiciousAttempts = status.suspiciousAttempts;
          this.lastGmailAccess = status.lastAccess ? new Date(status.lastAccess) : null;
        },
        error: (error) => {
          console.error('Error loading Gmail status:', error);
        }
      })
    );

    // Load Gmail alerts
    this.subscriptions.add(
      this.authService.getUnverifiedGmailSessions().subscribe({
        next: (alerts) => {
          this.gmailAlerts = alerts;
        },
        error: (error) => {
          console.error('Error loading Gmail alerts:', error);
        }
      })
    );
  }

  connectGmail(): void {
    this.subscriptions.add(
      this.authService.getGmailAuthUrl().subscribe({
        next: (response) => {
          window.location.href = response.authUrl;
        },
        error: (error) => {
          this.notificationService.showError('Failed to connect Gmail: ' + error.message);
        }
      })
    );
  }

  disconnectGmail(): void {
    if (confirm('Are you sure you want to disconnect your Gmail account?')) {
      this.subscriptions.add(
        this.authService.disconnectGmail().subscribe({
          next: () => {
            this.isGmailConnected = false;
            this.gmailEmail = '';
            this.gmailAccessCount = 0;
            this.suspiciousAttempts = 0;
            this.gmailAlerts = [];
            this.notificationService.showSuccess('Gmail disconnected successfully');
          },
          error: (error) => {
            this.notificationService.showError('Failed to disconnect Gmail');
          }
        })
      );
    }
  }

  verifyGmailDevice(sessionId: number): void {
    this.subscriptions.add(
      this.authService.verifyGmailDevice(sessionId).subscribe({
        next: () => {
          this.notificationService.showSuccess('Device verified successfully');
          this.loadGmailStatus(); // Refresh data
        },
        error: (error) => {
          this.notificationService.showError('Failed to verify device');
        }
      })
    );
  }

  blockGmailDevice(sessionId: number): void {
    this.subscriptions.add(
      this.authService.blockGmailDevice(sessionId).subscribe({
        next: () => {
          this.notificationService.showSuccess('Device blocked successfully');
          this.loadGmailStatus(); // Refresh data
        },
        error: (error) => {
          this.notificationService.showError('Failed to block device');
        }
      })
    );
  }

  private updateChartsWithRealData(): void {
    if (!this.threatStats) return;
    
    const hasData = this.threatStats.totalThreats > 0;
    
    if (hasData) {
      // Update with real data
      this.threatTypeChartData = {
        labels: ['IP Address', 'Domain', 'URL', 'File Hash', 'Email'],
        datasets: [{
          ...this.threatTypeChartData.datasets[0],
          data: [
            this.threatStats.ipThreats || 0,
            this.threatStats.domainThreats || 0,
            this.threatStats.urlThreats || 0,
            this.threatStats.hashThreats || 0,
            this.threatStats.emailThreats || 0
          ],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
        }]
      };

      this.severityChartData = {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [{
          ...this.severityChartData.datasets[0],
          data: [
            this.threatStats.criticalThreats || 0,
            this.threatStats.highThreats || 0,
            this.threatStats.mediumThreats || 0,
            this.threatStats.lowThreats || 0
          ],
          backgroundColor: ['#f44336', '#ff9800', '#ffeb3b', '#4caf50']
        }]
      };
    } else {
      this.setEmptyChartData();
    }

    // Update timeline data
    const total = this.threatStats.totalThreats || 0;
    if (total === 0) {
      this.timelineChartData.datasets[0].data = [0, 0, 0, 0, 0, 0, 0];
    } else {
      const baseValue = Math.floor(total / 7);
      const timelineData = [];
      for (let i = 0; i < 7; i++) {
        timelineData.push(baseValue + Math.floor(Math.random() * 20) - 10);
      }
      this.timelineChartData.datasets[0].data = timelineData;
    }
  }

  private setEmptyChartData(): void {
    this.threatTypeChartData = {
      labels: ['No Data Available'],
      datasets: [{
        ...this.threatTypeChartData.datasets[0],
        data: [1],
        backgroundColor: ['#e0e0e0']
      }]
    };

    this.severityChartData = {
      labels: ['No Data Available'],
      datasets: [{
        ...this.severityChartData.datasets[0],
        data: [1],
        backgroundColor: ['#e0e0e0']
      }]
    };
  }

  private setupWebSocketListeners(): void {
    this.subscriptions.add(
      this.websocketService.getThreatUpdates().subscribe(update => {
        console.log('WebSocket update:', update);
        if (update && update.type === 'STATUS_UPDATE') {
          this.refreshData();
        }
      })
    );

    // ========== NEW: Listen for Gmail alerts ==========
    this.subscriptions.add(
      this.websocketService.listen('gmail-alert').subscribe((alert: any) => {
        this.gmailAlerts.unshift(alert);
        this.suspiciousAttempts++;
        this.notificationService.showWarning(
          `⚠️ Suspicious Gmail access detected from ${alert.location}`
        );
      })
    );
  }

  refreshData(): void {
    this.loadDashboardData();
    this.loadGmailStatus(); // Add this
    this.notificationService.showInfo('Refreshing dashboard data...');
  }

  refreshMap(): void {
    console.log('Refreshing map...');
  }

  getTotalThreats(): number {
    if (!this.threatTypeChartData?.datasets[0]?.data) return 1;
    return (this.threatTypeChartData.datasets[0].data as number[]).reduce((a, b) => a + b, 0);
  }

  getTotalSeverity(): number {
    if (!this.severityChartData?.datasets[0]?.data) return 1;
    return (this.severityChartData.datasets[0].data as number[]).reduce((a, b) => a + b, 0);
  }

  getBackgroundColor(index: number): string {
    const colors = this.threatTypeChartData.datasets[0].backgroundColor;
    if (Array.isArray(colors) && colors.length > index) {
      return colors[index] as string;
    }
    return '#ccc';
  }

  getSeverityBackgroundColor(index: number): string {
    const colors = this.severityChartData.datasets[0].backgroundColor;
    if (Array.isArray(colors) && colors.length > index) {
      return colors[index] as string;
    }
    return '#ccc';
  }

  getSeverityCount(severity: ThreatSeverity): number {
    if (!this.recentThreats.length) return 0;
    return this.recentThreats.filter(threat => threat.severity === severity).length;
  }

  getThreatTypeIcon(type: string): string {
    switch(type) {
      case 'IP_ADDRESS': return 'language';
      case 'DOMAIN': return 'public';
      case 'URL': return 'link';
      case 'FILE_HASH': return 'description';
      case 'EMAIL': return 'email';
      default: return 'warning';
    }
  }

  getSeverityColor(severity: string): string {
    switch(severity) {
      case 'CRITICAL': return '#f44336';
      case 'HIGH': return '#ff9800';
      case 'MEDIUM': return '#ffeb3b';
      case 'LOW': return '#4caf50';
      default: return '#9e9e9e';
    }
  }

  hasData(): boolean {
    return this.threatStats?.totalThreats > 0;
  }
}