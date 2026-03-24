import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

import { SettingsRoutingModule } from './settings-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { SettingsComponent } from './pages/settings/settings.component';
import { GmailConnectComponent } from './components/gmail-connect/gmail-connect.component';

@NgModule({
  declarations: [
    SettingsComponent,
    GmailConnectComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    
    // Material
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    
    // App Modules
    SettingsRoutingModule,
    SharedModule
  ],
  exports: [
    SettingsComponent,
    GmailConnectComponent
  ]
})
export class SettingsModule { }