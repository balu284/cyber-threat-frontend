import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AlertsRoutingModule } from './alerts-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { GmailAlertsComponent } from './components/gmail-alerts/gmail-alerts.component';

@NgModule({
  declarations: [
    GmailAlertsComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    
    // Material
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    
    // App Modules
    AlertsRoutingModule,
    SharedModule
  ],
  exports: [
    GmailAlertsComponent
  ]
})
export class AlertsModule { }