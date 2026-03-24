import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { FormControl } from '@angular/forms';
import { ThreatIntelService } from '../../../../core/services/threat-intel.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { GlobalThreatIndicator, IndicatorType, ThreatSeverity } from '../../../../core/models/threat.model';

@Component({
  selector: 'app-threats-list-page',
  templateUrl: './threats-list-page.component.html',
  styleUrls: ['./threats-list-page.component.scss']
})
export class ThreatsListPageComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  dataSource = new MatTableDataSource<GlobalThreatIndicator>();
  displayedColumns: string[] = ['indicator', 'type', 'severity', 'sourceFeed', 'lastSeen', 'actions'];
  loading = false;
  totalThreats = 0;
  pageSize = 10;
  currentPage = 0;

  // Use FormControl instead of ngModel
  searchControl = new FormControl('');

  // Filters
  selectedType: string = 'ALL';
  selectedSeverity: string = 'ALL';

  indicatorTypes = [
    { value: 'ALL', label: 'All Types' },
    { value: 'IP_ADDRESS', label: 'IP Address' },
    { value: 'DOMAIN', label: 'Domain' },
    { value: 'URL', label: 'URL' },
    { value: 'FILE_HASH', label: 'File Hash' },
    { value: 'EMAIL', label: 'Email' }
  ];

  severityLevels = [
    { value: 'ALL', label: 'All Severities' },
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' },
    { value: 'CRITICAL', label: 'Critical' }
  ];

  constructor(
    private threatIntelService: ThreatIntelService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadThreats();
    
    // Listen to search input changes
    this.searchControl.valueChanges.subscribe(value => {
      if (!value) {
        this.loadThreats();
      }
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadThreats(): void {
    this.loading = true;
    
    this.threatIntelService.getActiveThreats(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        this.dataSource.data = response.threats;
        this.totalThreats = response.totalItems;
        this.loading = false;
      },
      error: (error) => {
        this.notificationService.showError('Failed to load threats');
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    this.currentPage = 0;
    this.loadThreats();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.selectedType = 'ALL';
    this.selectedSeverity = 'ALL';
    this.currentPage = 0;
    this.loadThreats();
  }

  onPageChange(event: any): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadThreats();
  }

  refreshThreats(): void {
    this.threatIntelService.refreshThreatData().subscribe({
      next: () => {
        this.notificationService.showSuccess('Threat data refresh initiated');
        setTimeout(() => this.loadThreats(), 2000);
      },
      error: (error) => {
        this.notificationService.showError('Failed to refresh threat data');
      }
    });
  }

  getTypeLabel(type: string): string {
    const found = this.indicatorTypes.find(t => t.value === type);
    return found ? found.label : type;
  }

  searchThreats(): void {
    const searchTerm = this.searchControl.value;
    if (searchTerm && searchTerm.trim()) {
      this.threatIntelService.searchThreats(searchTerm).subscribe({
        next: (threats) => {
          this.dataSource.data = threats;
          this.totalThreats = threats.length;
        },
        error: (error) => {
          this.notificationService.showError('Search failed');
        }
      });
    } else {
      this.loadThreats();
    }
  }
}