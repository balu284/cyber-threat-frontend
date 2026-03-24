import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

import { HeaderComponent } from './components/header/header.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ThreatSeverityBadgeComponent } from './components/threat-severity-badge/threat-severity-badge.component';

// Pipes
import { ThreatSeverityPipe } from './pipes/threat-severity.pipe';
import { IndicatorTypePipe } from './pipes/indicator-type.pipe';
import { TimeAgoPipe } from './pipes/date-format.pipe';

// Directives
import { HasRoleDirective } from './directives/has-role.directive';
import { ConfirmDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';
import { MatDialogModule } from "@angular/material/dialog";

@NgModule({
  declarations: [
    // Components
    HeaderComponent,
    LoadingSpinnerComponent,
    ThreatSeverityBadgeComponent,
    ConfirmDialogComponent,
    
    // Pipes
    ThreatSeverityPipe,
    IndicatorTypePipe,
    TimeAgoPipe,
    
    // Directives
    HasRoleDirective
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatMenuModule,
    MatDividerModule,
    MatDialogModule
],
  exports: [
    // Components
    HeaderComponent,
    LoadingSpinnerComponent,
    ThreatSeverityBadgeComponent,
    
    // Pipes
    ThreatSeverityPipe,
    IndicatorTypePipe,
    TimeAgoPipe,
    
    // Directives
    HasRoleDirective,
    
    // Common Modules
    CommonModule,
    RouterModule,
    
    // Material Modules
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatMenuModule,
    MatDividerModule
  ]
})
export class SharedModule { }