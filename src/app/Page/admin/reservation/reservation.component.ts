import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { BookingService } from 'src/app/services/booking.service';
import { EditReservationDialogComponent } from './edit-reservation-dialog/edit-reservation-dialog.component';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.css']
})
export class ReservationComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'index',
    'guestHouseName',
    'roomNumber',
    'bedNumber',
    'checkInDate',
    'checkoutDate',
    'location',
    'purpose',
    'gender',
    'actions'
  ];

  originalData: any[] = []; // holds full list for filtering
  dataSource = new MatTableDataSource<any>();

  guestHouseFilter = 'All';
  roomFilter = 'All';
  bedFilter = 'All';

  guestHouseOptions: string[] = [];
  roomOptions: string[] = [];
  bedOptions: string[] = [];

  searchText: string = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private bookingService: BookingService,
  private dialog: MatDialog
  ){}

  ngOnInit(): void {
    this.fetchReservations();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

 fetchReservations(): void {
  this.bookingService.getAllBookings().subscribe((res: any[]) => {
    this.originalData = res;

    this.guestHouseOptions = [...new Set(res.map(r => r.guestHouseName))];
    this.roomOptions = [...new Set(res.map(r => r.roomNumber))];
    this.bedOptions = [...new Set(res.map(r => r.bedNumber))];

    // ✅ Reset all filters to show full list
    this.guestHouseFilter = 'All';
    this.roomFilter = 'All';
    this.bedFilter = 'All';
    this.searchText = '';

    this.dataSource.data = res; // ✅ Directly assign all data
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  });
}


  applyFilter(): void {
    let filteredData = this.originalData;

    if (this.guestHouseFilter !== 'All') {
      filteredData = filteredData.filter(r => r.guestHouseName === this.guestHouseFilter);
    }

    if (this.roomFilter !== 'All') {
      filteredData = filteredData.filter(r => r.roomNumber === this.roomFilter);
    }

    if (this.bedFilter !== 'All') {
      filteredData = filteredData.filter(r => r.bedNumber === this.bedFilter);
    }

    if (this.searchText.trim()) {
      filteredData = filteredData.filter(item =>
        Object.values(item).join(' ').toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    this.dataSource.data = filteredData;
  }

  resetFilter(): void {
    this.guestHouseFilter = 'All';
    this.roomFilter = 'All';
    this.bedFilter = 'All';
    this.searchText = '';
    this.dataSource.data = this.originalData;
  }

  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
    this.applyFilter();
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.bookingService.deleteBooking(id).subscribe(() => {
        alert('Booking deleted successfully');
        this.fetchReservations();
      });
    }
  }

onEdit(booking: any): void {
  const dialogRef = this.dialog.open(EditReservationDialogComponent, {
    width: '500px',
    data: booking
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.fetchReservations(); // reload after edit
    }
  });
}


}
