import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Angular Material Imports - ADDED ALL MISSING MODULES
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';  // ADDED
import { MatInputModule } from '@angular/material/input';            // ADDED
import { MatSelectModule } from '@angular/material/select';          // ADDED
import { MatOptionModule } from '@angular/material/core';            // ADDED
import { MatTabsModule } from '@angular/material/tabs';              // ADDED
import { MatDialogModule } from '@angular/material/dialog';          // ADDED
import { MatSnackBarModule } from '@angular/material/snack-bar';     // ADDED

// Components
import { LoginHistoryComponent } from './pages/login-history/login-history.component';

// Routes
const routes: Routes = [
  { path: 'login-history', component: LoginHistoryComponent }
];

@NgModule({
  declarations: [
    LoginHistoryComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule,
    
    // Material - ALL MODULES NOW INCLUDED
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatFormFieldModule,     // ← FIXES mat-form-field and mat-label errors
    MatInputModule,          // ← For input fields
    MatSelectModule,         // ← FIXES mat-select errors
    MatOptionModule,         // ← FIXES mat-option errors
    MatTabsModule,           // ← For tabs if needed
    MatDialogModule,         // ← For dialogs
    MatSnackBarModule        // ← For notifications
  ],
  exports: [
    LoginHistoryComponent
  ]
})
export class SecurityModule { }