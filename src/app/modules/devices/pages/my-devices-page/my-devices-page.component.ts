import { Component, OnInit } from '@angular/core';
import { DeviceService } from '../../../../core/services/device.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { Device, DeviceStatus } from '../../../../core/models/device.model';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-my-devices-page',
  templateUrl: './my-devices-page.component.html',
  styleUrls: ['./my-devices-page.component.scss']
})
export class MyDevicesPageComponent implements OnInit {
  devices: Device[] = [];
  loading = false;
  showRegistrationForm = false;
  errorMessage: string = '';

  constructor(
    private deviceService: DeviceService,
    private notificationService: NotificationService,
    private dialog: MatDialog  // Add MatDialog
  ) {}

  ngOnInit(): void {
    this.loadDevices();
  }

  loadDevices(): void {
    this.loading = true;
    this.errorMessage = '';
    
    console.log('Loading devices...');
    
    this.deviceService.getUserDevices().subscribe({
      next: (devices) => {
        console.log('Devices loaded successfully:', devices);
        this.devices = devices;
        this.loading = false;
        
        if (devices.length === 0) {
          console.log('No devices found for user');
        }
      },
      error: (error) => {
        console.error('Error loading devices:', error);
        this.errorMessage = error.error?.message || 'Failed to load devices';
        this.notificationService.showError(this.errorMessage);
        this.loading = false;
      }
    });
  }

  onDeviceRegistered(device: Device): void {
    console.log('Device registered:', device);
    this.devices.push(device);
    this.showRegistrationForm = false;
    this.notificationService.showSuccess('Device registered successfully');
  }

  // ========== NEW METHODS ==========

  // Pause device (set status to OFFLINE)
  pauseDevice(device: Device, event: Event): void {
    event.stopPropagation();
    
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Pause Monitoring',
        message: `Pause monitoring for "${device.deviceName}"? The device will appear offline and stop sending threat reports.`,
        confirmText: 'Pause',
        cancelText: 'Cancel',
        warningIcon: 'pause_circle',
        warningColor: '#ff9800'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        device.isUpdating = true;
        
        this.deviceService.updateDeviceStatus(device.deviceId, 'OFFLINE').subscribe({
          next: (updatedDevice) => {
            device.status = DeviceStatus.OFFLINE;
            device.isUpdating = false;
            this.notificationService.showInfo(`Paused monitoring for "${device.deviceName}"`);
          },
          error: (error) => {
            console.error('Error pausing device:', error);
            device.isUpdating = false;
            this.notificationService.showError(`Failed to pause "${device.deviceName}"`);
          }
        });
      }
    });
  }

  // Resume device (set status to ONLINE)
  resumeDevice(device: Device, event: Event): void {
    event.stopPropagation();
    
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Resume Monitoring',
        message: `Resume monitoring for "${device.deviceName}"? The device will come online and start sending threat reports again.`,
        confirmText: 'Resume',
        cancelText: 'Cancel',
        warningIcon: 'play_circle',
        warningColor: '#4caf50'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        device.isUpdating = true;
        
        this.deviceService.updateDeviceStatus(device.deviceId, 'ONLINE').subscribe({
          next: (updatedDevice) => {
            device.status = DeviceStatus.ONLINE;
            device.isUpdating = false;
            this.notificationService.showSuccess(`Resumed monitoring for "${device.deviceName}"`);
          },
          error: (error) => {
            console.error('Error resuming device:', error);
            device.isUpdating = false;
            this.notificationService.showError(`Failed to resume "${device.deviceName}"`);
          }
        });
      }
    });
  }

  // Remove device
  removeDevice(device: Device, event: Event): void {
    event.stopPropagation();
    
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Remove Device',
        message: `Are you sure you want to remove "${device.deviceName}" from monitoring? This action cannot be undone.`,
        confirmText: 'Remove',
        cancelText: 'Cancel',
        warningIcon: 'warning',
        warningColor: '#f44336'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.executeDeviceRemoval(device);
      }
    });
  }

  private executeDeviceRemoval(device: Device): void {
    device.isRemoving = true;
    
    this.deviceService.deleteDevice(device.deviceId).subscribe({
      next: () => {
        this.devices = this.devices.filter(d => d.deviceId !== device.deviceId);
        this.notificationService.showSuccess(`"${device.deviceName}" removed successfully`);
        
        if (this.devices.length === 0) {
          this.notificationService.showInfo('No devices registered. Add a device to start monitoring.');
        }
      },
      error: (error) => {
        console.error('Error removing device:', error);
        device.isRemoving = false;
        this.notificationService.showError(`Failed to remove "${device.deviceName}"`);
      }
    });
  }

  // ========== EXISTING METHODS ==========

  getStatusIcon(status: DeviceStatus): string {
    switch (status) {
      case DeviceStatus.ONLINE: return 'check_circle';
      case DeviceStatus.OFFLINE: return 'offline_bolt';
      case DeviceStatus.SUSPENDED: return 'pause_circle';
      default: return 'help';
    }
  }

  getStatusColor(status: DeviceStatus): string {
    switch (status) {
      case DeviceStatus.ONLINE: return 'primary';
      case DeviceStatus.OFFLINE: return 'warn';
      case DeviceStatus.SUSPENDED: return 'accent';
      default: return '';
    }
  }

  getThreatCount(device: Device): number {
    return device.threatEvents?.length || 0;
  }

  getTimeAgo(dateStr: string): string {
    if (!dateStr) return 'Never';
    
    const date = new Date(dateStr);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  }

  refreshDevices(): void {
    this.loadDevices();
  }
}