import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { GmailAlertsComponent } from './components/gmail-alerts/gmail-alerts.component';

const routes: Routes = [
  {
    path: 'gmail',
    component: GmailAlertsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: '',
    redirectTo: 'gmail',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AlertsRoutingModule { }