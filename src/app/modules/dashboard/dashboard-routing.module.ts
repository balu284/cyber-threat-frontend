import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';

// Existing component
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
    canActivateChild: [AuthGuard], // ✅ Protect all child routes
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      // Use DashboardPageComponent temporarily
      { path: 'home', component: DashboardPageComponent },
      { path: 'my-devices', component: DashboardPageComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
