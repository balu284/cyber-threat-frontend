import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import * as L from 'leaflet';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { GlobalThreatIndicator } from '../../../../core/models/threat.model';

@Component({
  selector: 'app-threat-map',
  templateUrl: './threat-map.component.html',
  styleUrls: ['./threat-map.component.scss']
})
export class ThreatMapComponent implements OnInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;
  
  private map: L.Map | null = null;
  public markers: L.Marker[] = [];
  public threats: GlobalThreatIndicator[] = [];
  public loading = true;
  public errorMessage: string = '';

  // Default coordinates for different regions (used as fallback)
  private regionCoordinates: [number, number][] = [
    [40.7128, -74.0060], // New York
    [51.5074, -0.1278],  // London
    [48.8566, 2.3522],   // Paris
    [35.6762, 139.6503], // Tokyo
    [52.5200, 13.4050],  // Berlin
    [34.0522, -118.2437], // Los Angeles
    [41.9028, 12.4964],  // Rome
    [19.0760, 72.8777],  // Mumbai
    [-33.8688, 151.2093], // Sydney
    [55.7558, 37.6173],  // Moscow
    [28.6139, 77.2090],  // Delhi
    [39.9042, 116.4074], // Beijing
    [14.5995, 120.9842], // Manila
    [-23.5505, -46.6333], // Sao Paulo
    [19.4326, -99.1332], // Mexico City
  ];

  constructor(private threatIntelService: ThreatIntelService) {}

  ngOnInit(): void {
    this.loadThreats();
  }

  ngOnDestroy(): void {
    this.destroyMap();
  }

  private loadThreats(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.threatIntelService.getActiveThreats(0, 100).subscribe({
      next: (response) => {
        this.threats = response.threats || [];
        console.log(`Loaded ${this.threats.length} threats for map`);
        this.initMap();
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load threats for map', error);
        this.errorMessage = 'Failed to load threat data';
        this.loading = false;
        // Still initialize map even with error
        setTimeout(() => this.initMap(), 100);
      }
    });
  }

  private initMap(): void {
    if (!this.mapContainer?.nativeElement) {
      return;
    }

    this.destroyMap();

    try {
      this.map = L.map(this.mapContainer.nativeElement).setView([20, 0], 2);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(this.map);

      this.addThreatMarkers();

      setTimeout(() => {
        this.map?.invalidateSize();
      }, 200);

    } catch (error) {
      console.error('Error initializing map:', error);
    }
  }

  private addThreatMarkers(): void {
    if (!this.map) return;

    this.markers = [];

    if (this.threats.length === 0) {
      // No threats to show
      return;
    }

    this.threats.forEach((threat, index) => {
      // Use index to cycle through coordinates
      const coords = this.regionCoordinates[index % this.regionCoordinates.length];
      
      const marker = this.createThreatMarker(threat, coords);
      marker.addTo(this.map!);
      this.markers.push(marker);
    });

    // Fit map bounds if we have markers
    if (this.markers.length > 0) {
      const group = L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }
  }

  private createThreatMarker(threat: GlobalThreatIndicator, coords: [number, number]): L.Marker {
    const color = this.getSeverityColor(threat.severity);
    const type = threat.type || 'UNKNOWN';
    
    const icon = L.divIcon({
      className: `marker-${threat.severity?.toLowerCase() || 'unknown'}`,
      html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      iconSize: [16, 16]
    });

    const marker = L.marker(coords, { icon });
    
    marker.bindPopup(`
      <div style="font-family: Arial, sans-serif; padding: 5px;">
        <b>${type} Threat</b><br>
        <code style="background: #f5f5f5; padding: 2px 4px; border-radius: 3px;">${threat.indicator}</code><br>
        <span style="color: ${color}; font-weight: bold;">${threat.severity || 'UNKNOWN'}</span><br>
        <small>Source: ${threat.sourceFeed || 'Unknown'}</small><br>
        <small>${new Date(threat.lastSeen || threat.firstSeen).toLocaleDateString()}</small>
      </div>
    `);

    return marker;
  }

  private getSeverityColor(severity: string): string {
    switch(severity?.toUpperCase()) {
      case 'CRITICAL': return '#f44336';
      case 'HIGH': return '#ff9800';
      case 'MEDIUM': return '#ffeb3b';
      case 'LOW': return '#4caf50';
      default: return '#9e9e9e';
    }
  }

  private destroyMap(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
    this.markers = [];
  }

  refreshMap(): void {
    this.loadThreats();
  }

  getMarkerCount(): number {
    return this.markers.length;
  }
}