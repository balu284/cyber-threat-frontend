import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { GlobalThreatIndicator } from '../../../../core/models/threat.model';

@Component({
  selector: 'app-threat-details-page',
  templateUrl: './threat-details-page.component.html',
  styleUrls: ['./threat-details-page.component.scss']
})
export class ThreatDetailsPageComponent implements OnInit {
  threat: GlobalThreatIndicator | null = null;
  loading = false;
  relatedThreats: GlobalThreatIndicator[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private threatIntelService: ThreatIntelService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const threatId = params['id'];
      if (threatId) {
        this.loadThreatDetails(threatId);
      }
    });
  }

  private loadThreatDetails(threatId: string): void {
    this.loading = true;
    
    // Since we don't have a specific endpoint for threat details,
    // we'll load all threats and find the matching one
    this.threatIntelService.getActiveThreats(0, 100).subscribe({
      next: (response) => {
        const threat = response.threats.find((t: GlobalThreatIndicator) => t.id === +threatId);
        if (threat) {
          this.threat = threat;
          this.loadRelatedThreats(threat);
        } else {
          this.notificationService.showError('Threat not found');
          this.router.navigate(['/threats']);
        }
        this.loading = false;
      },
      error: (error) => {
        this.notificationService.showError('Failed to load threat details');
        this.loading = false;
      }
    });
  }

  private loadRelatedThreats(threat: GlobalThreatIndicator): void {
    this.threatIntelService.getThreatsByType(threat.type).subscribe({
      next: (threats) => {
        this.relatedThreats = threats
          .filter(t => t.id !== threat.id)
          .slice(0, 5);
      },
      error: (error) => {
        console.error('Failed to load related threats', error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/threats']);
  }
}
