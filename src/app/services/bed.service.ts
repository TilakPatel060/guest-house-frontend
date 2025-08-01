import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BedService {
  private apiUrl = 'https://localhost:7272/api/Bed';

  constructor(private http: HttpClient) {}

  getBedsByRoom(roomId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/by-room/${roomId}`);
  }
}
