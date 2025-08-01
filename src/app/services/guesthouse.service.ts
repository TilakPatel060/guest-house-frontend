import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../model/api-response.model';
@Injectable({ providedIn: 'root' })
export class GuestHouseService {
  private apiUrl = 'https://localhost:7272/api/GuestHouse';

  constructor(private http: HttpClient) {}

  getAllGuestHouses() {
    return this.http.get<any[]>(this.apiUrl);
  }

 createGuestHouse(payload: any) {
    return this.http.post<ApiResponse<any>>(this.apiUrl, payload); 
  }

  getLocations(): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/locations`); 

  }

}
