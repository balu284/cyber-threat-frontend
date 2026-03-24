import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

// Chart.js - MUST BE IMPORTED HERE
import { NgChartsModule } from 'ng2-charts';

// Routing
import { DashboardRoutingModule } from './dashboard-routing.module';

// Shared
import { SharedModule } from '../../shared/shared.module';

// Components
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { ThreatMapComponent } from './components/threat-map/threat-map.component';

@NgModule({
  declarations: [
    DashboardPageComponent,
    ThreatMapComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    
    // Material
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    
    // Charts - THIS IS CRITICAL
    NgChartsModule,
    
    // App Modules
    DashboardRoutingModule,
    SharedModule
  ]
})
export class DashboardModule { }