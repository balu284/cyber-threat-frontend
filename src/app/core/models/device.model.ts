export interface Device {
  id: number;
  deviceId: string;
  deviceName: string;
  operatingSystem: string;
  ipAddress: string;
  macAddress: string;
  status: DeviceStatus;
  registeredAt: string;
  lastSeen: string;
  threatEvents?: LocalThreatEvent[];
  isRemoving?: boolean;
  isUpdating?: boolean;
}

export enum DeviceStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  SUSPENDED = 'SUSPENDED'
}

export interface LocalThreatEvent {
  id: number;
  deviceId: string;
  threatIndicator: string;
  indicatorType: string;
  severity: string;
  description: string;
  detectedAt: string;
  actionTaken: string;
  resolved: boolean;
}