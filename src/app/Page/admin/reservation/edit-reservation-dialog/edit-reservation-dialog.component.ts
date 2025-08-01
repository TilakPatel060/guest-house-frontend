import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BookingService } from 'src/app/services/booking.service';

@Component({
  selector: 'app-edit-reservation-dialog',
  templateUrl: './edit-reservation-dialog.component.html',
  styleUrls: ['./edit-reservation-dialog.component.css']
})
export class EditReservationDialogComponent {
  editForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    public dialogRef: MatDialogRef<EditReservationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public booking: any
  ) {
    console.log('Received booking in dialog:', booking); 

    
    this.editForm = this.fb.group({
      bookingID: [booking.bookingID],
      userID: [booking.userID], 
      bedID: [booking.bedID],   
      checkInDate: [new Date(booking.checkInDate)],
      checkoutDate: [new Date(booking.checkoutDate)],
      purpose: [booking.purpose],
      gender: [booking.gender],
      status: [booking.status ?? 0], 
      roomNumber: [booking.roomNumber],
      bedNumber: [booking.bedNumber],
      guestHouseName: [booking.guestHouseName],
      location: [booking.location]
    });
  }

  submit() {
    const updatedData = this.editForm.value;

    console.log('Submitting updated data:', updatedData); 


    if (!updatedData.bookingID || !updatedData.userID || !updatedData.bedID) {
      alert('Invalid booking data. Please ensure all fields are filled properly.');
      return;
    }

    this.bookingService.updateBooking(updatedData).subscribe({
      next: () => {
        alert('Booking updated successfully');
        this.dialogRef.close(true); 
      },
      error: (err) => {
        console.error('Update failed:', err);
        alert('Failed to update booking. Please try again.');
      }
    });
  }
}
