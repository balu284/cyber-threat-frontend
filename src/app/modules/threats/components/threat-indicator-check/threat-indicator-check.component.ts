import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { IndicatorType } from '../../../../core/models/threat.model';

@Component({
  selector: 'app-threat-indicator-check',
  templateUrl: './threat-indicator-check.component.html',
  styleUrls: ['./threat-indicator-check.component.scss']
})
export class ThreatIndicatorCheckComponent {
  checkForm: FormGroup;
  loading = false;
  checkResult: any = null;

  indicatorTypes = [
    { value: 'IP_ADDRESS', label: 'IP Address', placeholder: 'e.g., 192.168.1.1' },
    { value: 'DOMAIN', label: 'Domain', placeholder: 'e.g., malicious-domain.com' },
    { value: 'URL', label: 'URL', placeholder: 'e.g., http://malicious-site.com/path' },
    { value: 'FILE_HASH', label: 'File Hash', placeholder: 'e.g., d41d8cd98f00b204e9800998ecf8427e' },
    { value: 'EMAIL', label: 'Email', placeholder: 'e.g., phishing@example.com' }
  ];

  constructor(
    private fb: FormBuilder,
    private threatIntelService: ThreatIntelService,
    private notificationService: NotificationService
  ) {
    this.checkForm = this.fb.group({
      indicator: ['', [Validators.required]],
      type: ['IP_ADDRESS', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.checkForm.valid) {
      this.loading = true;
      this.checkResult = null;

      const { indicator, type } = this.checkForm.value;

      this.threatIntelService.checkIndicator(indicator, type).subscribe({
        next: (result) => {
          this.checkResult = result;
          this.loading = false;
        },
        error: (error) => {
          this.notificationService.showError('Failed to check indicator');
          this.loading = false;
        }
      });
    }
  }

  clearForm(): void {
    this.checkForm.reset({ type: 'IP_ADDRESS' });
    this.checkResult = null;
  }

  getPlaceholder(): string {
    const selectedType = this.indicatorTypes.find(t => t.value === this.checkForm.get('type')?.value);
    return selectedType?.placeholder || 'Enter indicator...';
  }
}