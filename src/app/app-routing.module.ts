import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';

const routes: Routes = [

  // Default route - redirect to login
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  // Auth Module (Login / Register)
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },

  // OAuth2 Success Callback
  {
    path: 'auth/oauth2/success',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },

  // Gmail Callback
  {
    path: 'gmail/callback',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },

  // Dashboard Module (Protected)
  {
    path: 'dashboard',
    loadChildren: () => import('./modules/dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard]
  },

  // Threat Intelligence Module (Protected)
  {
    path: 'threats',
    loadChildren: () => import('./modules/threats/threats.module').then(m => m.ThreatsModule),
    canActivate: [AuthGuard]
  },

  // Devices Module (Protected)
  {
    path: 'devices',
    loadChildren: () => import('./modules/devices/devices.module').then(m => m.DevicesModule),
    canActivate: [AuthGuard]
  },

  // Security Module (Protected)
  {
    path: 'security',
    loadChildren: () => import('./modules/security/security.module').then(m => m.SecurityModule),
    canActivate: [AuthGuard]
  },

  // Admin Module (Protected + Role Based)
  {
    path: 'admin',
    loadChildren: () => import('./modules/admin/admin.module').then(m => m.AdminModule),
    canActivate: [AuthGuard, AdminGuard]
  },

  // Wildcard fallback - redirect to login
  { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }