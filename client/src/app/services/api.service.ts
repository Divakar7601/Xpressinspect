import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiBaseUrl; 

  constructor(private http: HttpClient) {}

  getInspectorData(): Observable<any> {
    const idToken = localStorage.getItem('idToken') || '';

    if (!idToken) {
      console.warn('⚠️ No ID Token found. Please log in again.');
      return throwError(() => new Error('No token found'));
    }

    const headers = new HttpHeaders({
      'Authorization': idToken  
    });

    return this.http.get(`${this.baseUrl}/inspector-data`, { headers });
  }
}
