import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyDevicesPageComponent } from './pages/my-devices-page/my-devices-page.component';
import { DeviceDetailsPageComponent } from './pages/device-details-page/device-details-page.component';
import { DownloadAgentComponent } from './pages/download-agent/download-agent.component';  // NEW

const routes: Routes = [
  { path: '', component: MyDevicesPageComponent },
  { path: 'download', component: DownloadAgentComponent },  // NEW
  { path: 'details/:id', component: DeviceDetailsPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DevicesRoutingModule { }