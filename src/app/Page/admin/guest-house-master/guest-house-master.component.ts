import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GuestHouseService } from 'src/app/services/guesthouse.service';
import { GuestHouse } from 'src/app/model/guesthouse.model';

@Component({
  selector: 'app-guesthouse',
  templateUrl: './guest-house-master.component.html',
  styleUrls: ['./guest-house-master.component.css']
})
export class GuesthouseComponent implements OnInit {
  detailsForm!: FormGroup;
  configForm!: FormGroup;

  locations: string[] = [];
  guestHouses: GuestHouse[] = [];

  constructor(
    private fb: FormBuilder,
    private guestService: GuestHouseService
  ) {}

  ngOnInit(): void {
    this.detailsForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required]
    });

    this.configForm = this.fb.group({
      numberOfRooms: [1, [Validators.required, Validators.min(1)]],
      bedsPerRoom: [1, [Validators.required, Validators.min(1)]]
    });

    this.fetchLocations();
    this.loadGuestHouses();
  }

  fetchLocations(): void {
    this.guestService.getLocations().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.locations = res.data;
        }
      },
      error: (err) => {
        console.error('❌ Failed to fetch locations:', err);
      }
    });
  }

  loadGuestHouses(): void {
    this.guestService.getAllGuestHouses().subscribe({
      next: (res) => {
        this.guestHouses = res;
      },
      error: (err) => {
        console.error('❌ Failed to load guest houses:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.detailsForm.invalid || this.configForm.invalid) {
      console.warn('⚠️ Invalid form data');
      return;
    }

    const payload = {
      name: this.detailsForm.value.name,
      location: this.detailsForm.value.location,
      numberOfRooms: this.configForm.value.numberOfRooms,
      bedsPerRoom: this.configForm.value.bedsPerRoom,
      status: 'Active'
    };

    console.log('🚀 Submitting GuestHouse:', payload); // ✅ See payload before sending

    this.guestService.createGuestHouse(payload).subscribe({
      next: () => {
        console.log('✅ Guest house created successfully!');
        this.loadGuestHouses();
        this.resetForms();
      },
      error: (err) => {
        console.error('❌ Failed to create guest house.', err);
      }
    });
  }

  resetForms(): void {
    this.detailsForm.reset();
    this.configForm.reset();
  }
}
