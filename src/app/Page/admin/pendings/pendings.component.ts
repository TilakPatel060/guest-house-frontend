import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { BookingService } from 'src/app/services/booking.service';
import { MatPaginator } from '@angular/material/paginator';

interface PendingRequest {
  bookingID: number;
  guestHouseName: string;
  location: string;
  checkInDate: string;
  checkOutDate: string;
  roomNumber: number;
  bedNumber: number;
  status: number;
}

@Component({
  selector: 'app-pendings',
  templateUrl: './pendings.component.html',
  styleUrls: ['./pendings.component.css']
})
export class PendingsComponent implements OnInit {
  displayedColumns: string[] = ['srNo', 'guestHouse', 'location', 'checkInDate', 'checkOutDate', 'roomNumber', 'bedNumber', 'status', 'actions'];
  dataSource: MatTableDataSource<PendingRequest> = new MatTableDataSource();

  guestHouseList: string[] = [];
  roomList: number[] = [];
  bedList: number[] = [];

  filterGuestHouse: string = '';
  filterRoom: number | '' = '';
  filterBed: number | '' = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.fetchPendingRequests();
  }

  fetchPendingRequests(): void {
    this.bookingService.getAllBookings().subscribe({
      next: (data: PendingRequest[]) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;

        // Load filter dropdowns
        this.guestHouseList = [...new Set(data.map(d => d.guestHouseName))];
        this.roomList = [...new Set(data.map(d => d.roomNumber))];
        this.bedList = [...new Set(data.map(d => d.bedNumber))];
      },
      error: (err) => {
        alert('❌ Failed to fetch bookings');
        console.error(err);
      }
    });
  }

  applyFilters(): void {
    this.dataSource.filterPredicate = (data: PendingRequest, filter: string) => {
      const filters = JSON.parse(filter);
      return (
        (!filters.guestHouse || data.guestHouseName === filters.guestHouse) &&
        (!filters.room || data.roomNumber === filters.room) &&
        (!filters.bed || data.bedNumber === filters.bed)
      );
    };

    this.dataSource.filter = JSON.stringify({
      guestHouse: this.filterGuestHouse,
      room: this.filterRoom,
      bed: this.filterBed
    });

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  resetFilters(): void {
    this.filterGuestHouse = '';
    this.filterRoom = '';
    this.filterBed = '';
    this.dataSource.filter = '';
  }

  approveRequest(row: PendingRequest): void {
    this.bookingService.approveBooking(row.bookingID).subscribe({
      next: () => {
        row.status = 1;
        this.dataSource._updateChangeSubscription();
        alert('✅ Booking Approved');
      },
      error: (err) => {
        console.error(err);
        alert('❌ Approval Failed');
      }
    });
  }

  rejectRequest(row: PendingRequest): void {
    this.bookingService.rejectBooking(row.bookingID).subscribe({
      next: () => {
        row.status = 2;
        this.dataSource._updateChangeSubscription();
        alert('🚫 Booking Rejected');
      },
      error: (err) => {
        console.error(err);
        alert('❌ Rejection Failed');
      }
    });
  }

  getStatusLabel(status: number): string {
    return status === 0 ? 'Pending' : status === 1 ? 'Approved' : 'Rejected';
  }
}
