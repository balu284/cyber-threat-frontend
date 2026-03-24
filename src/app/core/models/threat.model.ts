export interface GlobalThreatIndicator {
  longitude: number;
  latitude: number;
  id: number;
  indicator: string;
  type: IndicatorType;
  severity: ThreatSeverity;
  description: string;
  sourceFeed: string;
  firstSeen: string;
  lastSeen: string;
  confidenceLevel: string;
  active: boolean;
}

export interface LocalThreatEvent {
  id: number;
  deviceId: string;
  threatIndicator: string;
  indicatorType: IndicatorType;
  severity: ThreatSeverity;
  description: string;
  detectedAt: string;
  actionTaken: string;
  resolved: boolean;
}

export enum IndicatorType {
  IP_ADDRESS = 'IP_ADDRESS',
  DOMAIN = 'DOMAIN',
  URL = 'URL',
  FILE_HASH = 'FILE_HASH',
  EMAIL = 'EMAIL'
}

export enum ThreatSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface ThreatStats {
critical: any;
email: any;
hash: any;
url: any;
domain: any;
ip: any;
total: any;
  emailThreats: number;
  totalThreats: number;
  ipThreats: number;
  domainThreats: number;
  urlThreats: number;
  hashThreats: number;
  criticalThreats: number;
  lastUpdated: string;
}

/* ✅ ADD THIS */
export interface PaginatedThreatResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  threats: GlobalThreatIndicator[];
}
