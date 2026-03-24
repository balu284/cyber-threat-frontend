import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DevicesRoutingModule } from './devices-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { MyDevicesPageComponent } from './pages/my-devices-page/my-devices-page.component';
import { DeviceDetailsPageComponent } from './pages/device-details-page/device-details-page.component';
import { DeviceRegistrationComponent } from './components/device-registration/device-registration.component';
import { ThreatEventsComponent } from './components/threat-events/threat-events.component';
import { DownloadAgentComponent } from './pages/download-agent/download-agent.component';  // NEW
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    MyDevicesPageComponent,
    DeviceDetailsPageComponent,
    DeviceRegistrationComponent,
    ThreatEventsComponent,
    DownloadAgentComponent  // NEW
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    
    // Angular Material
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatExpansionModule,
    MatTooltipModule,
    MatCheckboxModule,
    
    // App Modules
    DevicesRoutingModule,
    SharedModule
  ]
})
export class DevicesModule { }