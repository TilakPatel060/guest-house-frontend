import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { BookingService } from 'src/app/services/booking.service';
import { Booking } from 'src/app/model/booking.model';

@Component({
  selector: 'app-mybookings',
  templateUrl: './mybookings.component.html',
  styleUrls: ['./mybookings.component.css']
})
export class MyBookingsComponent implements OnInit {
  displayedColumns: string[] = [
    'srNo', 'guestHouseName', 'location', 'checkInDate', 'checkoutDate',
    'roomNumber', 'bedNumber', 'status', 'actions'
  ];
  dataSource = new MatTableDataSource<Booking>([]);
  originalData: Booking[] = [];

  guestHouses: string[] = [];
  rooms: string[] = [];
  beds: string[] = [];

  selectedGuestHouse = '';
  selectedRoom = '';
  selectedBed = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    const userId = parseInt(localStorage.getItem('userId') || '0');
    if (!userId) return;

    this.bookingService.getBookingsByUser(userId).subscribe(res => {
      if (res.success && res.data) {
        this.originalData = res.data;
        this.dataSource = new MatTableDataSource(this.originalData);

        this.guestHouses = [...new Set(this.originalData.map(b => b.guestHouseName))];
        this.rooms = [...new Set(this.originalData.map(b => String(b.roomNumber)))];
        this.beds = [...new Set(this.originalData.map(b => String(b.bedNumber)))];

        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        });
      }
    });
  }

  applyFilters(): void {
    let filtered = this.originalData;

    if (this.selectedGuestHouse) {
      filtered = filtered.filter(b => b.guestHouseName === this.selectedGuestHouse);
    }
    if (this.selectedRoom) {
      filtered = filtered.filter(b => String(b.roomNumber) === this.selectedRoom);
    }
    if (this.selectedBed) {
      filtered = filtered.filter(b => String(b.bedNumber) === this.selectedBed);
    }

    this.dataSource.data = filtered;
  }

  resetFilters(): void {
    this.selectedGuestHouse = '';
    this.selectedRoom = '';
    this.selectedBed = '';
    this.dataSource.data = this.originalData;
  }

  cancel(bookingID: number): void {
    this.bookingService.deleteBooking(bookingID).subscribe(() => {
      this.originalData = this.originalData.filter(b => b.bookingID !== bookingID);
      this.dataSource.data = this.originalData;
    });
  }
}