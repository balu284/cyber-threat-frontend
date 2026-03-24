import { Component, OnInit } from '@angular/core';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  activeTabIndex = 0;
  systemStats: any = null;
  loading = false;

  constructor(
    private threatIntelService: ThreatIntelService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadSystemStats();
  }

  loadSystemStats(): void {
    this.loading = true;
    this.threatIntelService.getThreatStats().subscribe({
      next: (response) => {
        this.systemStats = response.statistics;
        this.loading = false;
      },
      error: (error) => {
        this.notificationService.showError('Failed to load system statistics');
        this.loading = false;
      }
    });
  }

  refreshData(): void {
    this.threatIntelService.refreshThreatData().subscribe({
      next: () => {
        this.notificationService.showSuccess('Threat data refresh initiated');
        setTimeout(() => this.loadSystemStats(), 3000);
      },
      error: (error) => {
        this.notificationService.showError('Failed to refresh threat data');
      }
    });
  }

  onTabChange(event: any): void {
    this.activeTabIndex = event.index;
  }
}