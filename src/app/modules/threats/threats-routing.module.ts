import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ThreatsListPageComponent } from './pages/threats-list-page/threats-list-page.component';
import { ThreatDetailsPageComponent } from './pages/threat-details-page/threat-details-page.component';
import { ThreatIndicatorCheckComponent } from './components/threat-indicator-check/threat-indicator-check.component';

const routes: Routes = [
  { path: '', component: ThreatsListPageComponent },
  { path: 'check', component: ThreatIndicatorCheckComponent },
  { path: 'details/:id', component: ThreatDetailsPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ThreatsRoutingModule { }