import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GuestHouseService } from 'src/app/services/guesthouse.service';
import { RoomService } from 'src/app/services/room.service';
import { BedService } from 'src/app/services/bed.service';
import { BookingService } from 'src/app/services/booking.service';

@Component({
  selector: 'app-booking-page',
  templateUrl: './booking-page.component.html',
  styleUrls: ['./booking-page.component.css']
})
export class BookingPageComponent implements OnInit {
  bookingForm!: FormGroup;
  guestHouses: any[] = [];
  rooms: any[] = [];
  beds: any[] = [];

  constructor(
    private fb: FormBuilder,
    private guestHouseService: GuestHouseService,
    private roomService: RoomService,
    private bedService: BedService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadGuestHouses();
  }

  initForm() {
    this.bookingForm = this.fb.group({
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestHouseId: ['', Validators.required],
      location: [{ value: '', disabled: true }],
      roomId: ['', Validators.required],
      bedId: ['', Validators.required],
      purpose: [''],
      acceptTerms: [false, Validators.requiredTrue],
      gender: ['', Validators.required],
      userId: ['2'] 
    });
  }

  loadGuestHouses() {
    this.guestHouseService.getAllGuestHouses().subscribe(data => {
      this.guestHouses = data;
    });
  }

  onGuestHouseChange(guestHouseId: number) {
    const selectedGuestHouse = this.guestHouses.find(g => g.id === +guestHouseId);
    this.bookingForm.patchValue({ location: selectedGuestHouse?.location || '' });

    this.roomService.getRoomsByGuestHouse(guestHouseId).subscribe(data => {
      this.rooms = data;
      this.beds = [];
      this.bookingForm.patchValue({ roomId: '', bedId: '' });
    });
  }

  onRoomChange(roomId: number) {
    this.bedService.getBedsByRoom(roomId).subscribe(data => {
      this.beds = data;
      this.bookingForm.patchValue({ bedId: '' });
    });
  }

  onSubmit() {
    if (this.bookingForm.invalid) {
      alert('Please fill all required fields!');
      return;
    }

    const formValues = this.bookingForm.getRawValue(); 

    const bookingData = {
      userID: +formValues.userId,       
      bedID: +formValues.bedId,        
      checkInDate: formValues.checkInDate,
      checkoutDate: formValues.checkOutDate,
      purpose: formValues.purpose,
      gender: +formValues.gender,       
      status: 0                       
    };

    this.bookingService.createBooking(bookingData).subscribe({
      next: (response) => {
        console.log('Booking successful:', response);
        alert('Booking submitted successfully!');
        this.bookingForm.reset();
        this.rooms = [];
        this.beds = [];
        this.bookingForm.patchValue({ userId: '2', location: '' });
      },
      error: (error) => {
        console.error('Booking submission failed:', error);
        alert('Booking failed! Please try again.');
      }
    });
  }
}
