import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-download-agent',
  templateUrl: './download-agent.component.html',
  styleUrls: ['./download-agent.component.scss']
})
export class DownloadAgentComponent implements OnInit {
  agentInfo: any = null;
  loading = false;
  downloading = false;

  constructor(
    private http: HttpClient,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadAgentInfo();
  }

  loadAgentInfo(): void {
    this.loading = true;
    this.http.get(`${environment.apiUrl}/agent/info`).subscribe({
      next: (info) => {
        this.agentInfo = info;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load agent info', error);
        this.loading = false;
      }
    });
  }

  downloadAgent(os: string): void {
    this.downloading = true;
    
    const downloadUrl = `${environment.apiUrl}/agent/download/${os}`;
    
    // Create a hidden anchor element
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    this.notificationService.showSuccess(`Downloading agent for ${os}...`);
    
    setTimeout(() => {
      this.downloading = false;
      this.showInstallInstructions(os);
    }, 2000);
  }

  showInstallInstructions(os: string): void {
    let instructions = '';
    
    switch(os) {
      case 'windows':
        instructions = '📥 Run the downloaded .exe file. If Windows SmartScreen appears, click "More info" then "Run anyway".';
        break;
      case 'mac':
        instructions = '📥 Open the .dmg file and drag the app to your Applications folder.';
        break;
      case 'linux':
        instructions = '📥 Install using: sudo dpkg -i cyberthreat-agent.deb';
        break;
    }
    
    this.notificationService.showInfo(instructions);
  }

  getOSIcon(os: string): string {
    switch(os) {
      case 'windows': return 'windows';
      case 'mac': return 'apple';
      case 'linux': return 'code';
      default: return 'computer';
    }
  }
}