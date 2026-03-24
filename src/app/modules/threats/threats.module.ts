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
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

import { ThreatsRoutingModule } from './threats-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { ThreatsListPageComponent } from './pages/threats-list-page/threats-list-page.component';
import { ThreatDetailsPageComponent } from './pages/threat-details-page/threat-details-page.component';
import { ThreatIndicatorCheckComponent } from './components/threat-indicator-check/threat-indicator-check.component';
import { ThreatSearchComponent } from './components/threat-search/threat-search.component';

@NgModule({
  declarations: [
    ThreatsListPageComponent,
    ThreatDetailsPageComponent,
    ThreatIndicatorCheckComponent,
    ThreatSearchComponent
  ],
  imports: [
    CommonModule,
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
    MatPaginatorModule,
    MatSortModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    
    // App Modules
    ThreatsRoutingModule,
    SharedModule
  ]
})
export class ThreatsModule { }