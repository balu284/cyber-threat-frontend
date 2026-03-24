import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DeviceService } from '../../../../core/services/device.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { Device } from '../../../../core/models/device.model';

@Component({
  selector: 'app-device-registration',
  templateUrl: './device-registration.component.html',
  styleUrls: ['./device-registration.component.scss']
})
export class DeviceRegistrationComponent {
  @Output() deviceRegistered = new EventEmitter<Device>();
  @Output() cancel = new EventEmitter<void>();

  registrationForm: FormGroup;
  loading = false;

  operatingSystems = [
    'Windows 10',
    'Windows 11', 
    'macOS',
    'Linux Ubuntu',
    'Linux CentOS',
    'Linux Debian',
    'Android',
    'iOS',
    'Other'
  ];

  constructor(
    private fb: FormBuilder,
    private deviceService: DeviceService,
    private notificationService: NotificationService
  ) {
    this.registrationForm = this.fb.group({
      deviceName: ['', [Validators.required, Validators.minLength(2)]],
      operatingSystem: ['', [Validators.required]],
      ipAddress: ['', [Validators.pattern(/^(\d{1,3}\.){3}\d{1,3}$/)]],
      macAddress: ['']
    });
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      this.loading = true;
      
      this.deviceService.registerDevice(this.registrationForm.value).subscribe({
        next: (device) => {
          this.deviceRegistered.emit(device);
          this.loading = false;
        },
        error: (error) => {
          this.notificationService.showError('Failed to register device');
          this.loading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  generateDeviceId(): string {
    return 'DEV-' + Math.random().toString(36).substr(2, 8).toUpperCase();
  }
}
