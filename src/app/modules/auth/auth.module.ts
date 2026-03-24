import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { AuthRoutingModule } from './auth-routing.module';

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { OAuth2SuccessComponent } from './pages/oauth2-success/oauth2-success.component';
import { GmailCallbackComponent } from './pages/gmail-callback/gmail-callback.component';
import { CallbackComponent } from './pages/callback/callback.component';  // ✅ ADD THIS

@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent,
    OAuth2SuccessComponent,
    GmailCallbackComponent,
    CallbackComponent  // ✅ ADD THIS
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    AuthRoutingModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
  ]
})
export class AuthModule { }