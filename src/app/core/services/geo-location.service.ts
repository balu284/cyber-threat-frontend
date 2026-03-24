import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeoLocationService {

  private API = 'http://localhost:8080/api/geo';

  constructor(private http: HttpClient) {}

  getGeo(ip: string): Observable<{ latitude: number; longitude: number }> {
    return this.http.get<{ latitude: number; longitude: number }>(
      `${this.API}/${ip}`
    );
  }
}
