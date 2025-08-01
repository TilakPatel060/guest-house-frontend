import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Booking } from 'src/app/model/booking.model';
import { ApiResponse } from '../model/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = 'https://localhost:7272/api/booking'; 

  constructor(private http: HttpClient) {}

  createBooking(bookingData: any): Observable<any> {
    return this.http.post(this.apiUrl, bookingData);
  }

 

  approveBooking(bookingID: number) {
    return this.http.put(`${this.apiUrl}/approve/${bookingID}`, {}); 
  }

  rejectBooking(bookingID: number) {
    return this.http.put(`${this.apiUrl}/reject/${bookingID}`, {}); 
  }

   
  getAllBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

 getBookingsByUser(userId: number): Observable<ApiResponse<Booking[]>> {
    return this.http.get<ApiResponse<Booking[]>>(`${this.apiUrl}/user/${userId}`);
  }

 deleteBooking(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`);
  }

  updateBooking(booking: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/${booking.bookingID}`, booking);
}

}

