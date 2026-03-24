import { Component, Input } from '@angular/core';
import { ThreatSeverity } from '../../../core/models/threat.model';

@Component({
  selector: 'app-threat-severity-badge',
  templateUrl: './threat-severity-badge.component.html',
  styleUrls: ['./threat-severity-badge.component.scss']
})
export class ThreatSeverityBadgeComponent {
  @Input() severity!: ThreatSeverity;
  @Input() showText: boolean = true;

  getSeverityClass(): string {
    switch (this.severity) {
      case ThreatSeverity.LOW: return 'severity-low';
      case ThreatSeverity.MEDIUM: return 'severity-medium';
      case ThreatSeverity.HIGH: return 'severity-high';
      case ThreatSeverity.CRITICAL: return 'severity-critical';
      default: return 'severity-unknown';
    }
  }

  getSeverityIcon(): string {
    switch (this.severity) {
      case ThreatSeverity.LOW: return 'info';
      case ThreatSeverity.MEDIUM: return 'warning';
      case ThreatSeverity.HIGH: return 'error';
      case ThreatSeverity.CRITICAL: return 'new_releases';
      default: return 'help';
    }
  }
}
