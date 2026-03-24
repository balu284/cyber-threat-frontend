import { Pipe, PipeTransform } from '@angular/core';
import { ThreatSeverity } from '../../core/models/threat.model';

@Pipe({
  name: 'threatSeverity'
})
export class ThreatSeverityPipe implements PipeTransform {
  transform(severity: ThreatSeverity): string {
    switch (severity) {
      case ThreatSeverity.LOW: return 'Low';
      case ThreatSeverity.MEDIUM: return 'Medium';
      case ThreatSeverity.HIGH: return 'High';
      case ThreatSeverity.CRITICAL: return 'Critical';
      default: return 'Unknown';
    }
  }
}