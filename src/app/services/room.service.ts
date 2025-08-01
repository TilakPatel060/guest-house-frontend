import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RoomService {
  private apiUrl = 'https://localhost:7272/api/Room';

  constructor(private http: HttpClient) {}

  getRoomsByGuestHouse(guestHouseId: number): Observable<any[]> {
  
    return this.http.get<any[]>(`${this.apiUrl}/by-guesthouse/${guestHouseId}`);
  }
}
