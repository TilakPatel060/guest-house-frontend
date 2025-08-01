import { Component, OnInit, ViewChild } from '@angular/core';
import { BookingService } from 'src/app/services/booking.service';
import { Booking } from 'src/app/model/booking.model';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportComponent implements OnInit {
  displayedColumns: string[] = [
    'srNo', 'guestHouseName', 'location', 'roomNumber', 'bedNumber',
    'checkInDate', 'checkoutDate', 'purpose', 'gender', 'status'
  ];
  dataSource = new MatTableDataSource<Booking>();
  allBookings: Booking[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Filter properties
  guestHouses: string[] = [];
  rooms: number[] = [];
  beds: number[] = [];

  selectedGuestHouse: string = 'All';
  selectedRoom: string = 'All';
  selectedBed: string = 'All';

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.bookingService.getAllBookings().subscribe(data => {
      this.allBookings = data;
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;

      // extract unique filters
      this.guestHouses = [...new Set(data.map(b => b.guestHouseName))];
      this.rooms = [...new Set(data.map(b => b.roomNumber))];
      this.beds = [...new Set(data.map(b => b.bedNumber))];
    });
  }

  applyFilter(): void {
    let filtered = this.allBookings;

    if (this.selectedGuestHouse !== 'All') {
      filtered = filtered.filter(b => b.guestHouseName === this.selectedGuestHouse);
    }
    if (this.selectedRoom !== 'All') {
      filtered = filtered.filter(b => b.roomNumber === +this.selectedRoom);
    }
    if (this.selectedBed !== 'All') {
      filtered = filtered.filter(b => b.bedNumber === +this.selectedBed);
    }

    this.dataSource.data = filtered;
    this.dataSource.paginator = this.paginator;
  }

  resetFilter(): void {
    this.selectedGuestHouse = 'All';
    this.selectedRoom = 'All';
    this.selectedBed = 'All';
    this.dataSource.data = this.allBookings;
    this.dataSource.paginator = this.paginator;
  }

  getGender(gender: number): string {
    return gender === 0 ? 'Male' : 'Female';
  }

  getStatus(status: number): string {
    switch (status) {
      case 0: return 'Pending';
      case 1: return 'Approved';
      case 2: return 'Rejected';
      default: return 'Unknown';
    }
  }
}
