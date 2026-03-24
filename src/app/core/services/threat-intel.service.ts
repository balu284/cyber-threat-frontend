import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { 
  GlobalThreatIndicator, 
  IndicatorType, 
  ThreatSeverity 
} from '../models/threat.model';

@Injectable({
  providedIn: 'root'
})
export class ThreatIntelService {
  private apiUrl = `${environment.apiUrl}/threat-intelligence`;

  constructor(private http: HttpClient) { }

  getActiveThreats(page: number = 0, size: number = 50, sortBy: string = 'lastSeen', direction: string = 'desc'): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('direction', direction);

    return this.http.get<any>(`${this.apiUrl}/active-threats`, { params }).pipe(
      map(response => {
        console.log('Raw API Response:', response);
        
        if (response && response.threats) {
          return response;
        } else if (Array.isArray(response)) {
          return { threats: response, totalItems: response.length };
        } else {
          return { threats: [], totalItems: 0 };
        }
      })
    );
  }

  getThreatsByType(type: IndicatorType): Observable<GlobalThreatIndicator[]> {
    return this.http.get<GlobalThreatIndicator[]>(`${this.apiUrl}/threats-by-type/${type}`);
  }

  getThreatsBySeverity(severity: ThreatSeverity): Observable<GlobalThreatIndicator[]> {
    return this.http.get<GlobalThreatIndicator[]>(`${this.apiUrl}/threats-by-severity/${severity}`);
  }

  checkIndicator(indicator: string, type: IndicatorType): Observable<any> {
    let params = new HttpParams()
      .set('indicator', indicator)
      .set('type', type);

    return this.http.get<any>(`${this.apiUrl}/check-indicator`, { params });
  }

  getThreatStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`).pipe(
      map(response => {
        console.log('Stats Response:', response);
        
        const stats = response.statistics || response;
        
        return {
          statistics: {
            totalThreats: stats.totalThreats || 0,
            ipThreats: stats.ipThreats || 0,
            domainThreats: stats.domainThreats || 0,
            urlThreats: stats.urlThreats || 0,
            hashThreats: stats.hashThreats || 0,
            emailThreats: stats.emailThreats || 0,
            criticalThreats: stats.criticalThreats || 0,
            highThreats: stats.highThreats || 0,
            mediumThreats: stats.mediumThreats || 0,
            lowThreats: stats.lowThreats || 0
          }
        };
      })
    );
  }

  searchThreats(query: string): Observable<GlobalThreatIndicator[]> {
    let params = new HttpParams().set('query', query);
    return this.http.get<GlobalThreatIndicator[]>(`${this.apiUrl}/search`, { params });
  }

  refreshThreatData(): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/refresh`, {});
  }

  getThreatSources(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/sources`);
  }

  // NEW: Get threats with filters
  getFilteredThreats(filters: any): Observable<GlobalThreatIndicator[]> {
    let params = new HttpParams();
    
    if (filters.type && filters.type !== 'ALL') {
      params = params.set('type', filters.type);
    }
    if (filters.severity && filters.severity !== 'ALL') {
      params = params.set('severity', filters.severity);
    }
    if (filters.source) {
      params = params.set('source', filters.source);
    }
    if (filters.search) {
      params = params.set('search', filters.search);
    }
    
    return this.http.get<GlobalThreatIndicator[]>(`${this.apiUrl}/filter`, { params });
  }
}