import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DashboardService, DashboardStats, BedStats } from 'src/app/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });

  stats = [
    { label: 'Available Rooms', value: 0, icon: 'meeting_room' },
    { label: 'Reservations', value: 0, icon: 'book_online' },
    { label: 'Pending Requests', value: 0, icon: 'hourglass_top' },
    { label: 'Check-ins', value: 0, icon: 'login' },
    { label: 'Check-outs', value: 0, icon: 'logout' }
  ];

  bedStats: BedStats = {
    availableBeds: 0,
    occupiedBeds: 0,
    checkIns: 0,
    totalNights: 0
  };

  bedStatsForm: FormGroup;
  bedStatsDisplayLabel: string = '';

  constructor(private dashboardService: DashboardService, private fb: FormBuilder) {
    this.bedStatsForm = this.fb.group({
      range: this.fb.group({
        start: [null],
        end: [null]
      })
    });
  }

  get bedStatsRangeGroup(): FormGroup {
    return this.bedStatsForm.get('range') as FormGroup;
  }

  ngOnInit(): void {
    this.loadDashboardStats();
    this.setTodayAsDefaultAndFetch();
    this.watchDateChanges();
  }

  loadDashboardStats(): void {
    console.log('Fetching dashboard stats...');
    this.dashboardService.getDashboardStats().subscribe({
      next: (response: { data: DashboardStats }) => {
        console.log('Dashboard stats response:', response);
        const data: DashboardStats = response.data;
        this.stats[0].value = data.availableRooms;
        this.stats[1].value = data.reservations;
        this.stats[2].value = data.pendingRequests;
        this.stats[3].value = data.checkIns;
        this.stats[4].value = data.checkOuts;
      },
      error: (err: any) => console.error('Dashboard stats fetch failed', err)
    });
  }

  fetchBedStats(): void {
    const { start, end } = this.bedStatsRangeGroup.value;
    if (!start || !end) return;

    const formattedStart = start.toISOString().split('T')[0];
    const formattedEnd = end.toISOString().split('T')[0];
    console.log(`Fetching bed stats from ${formattedStart} to ${formattedEnd}...`);

    this.dashboardService.getBedStats(formattedStart, formattedEnd).subscribe({
      next: (response: { data: BedStats }) => {
        console.log('Bed stats response:', response);
        this.bedStats = response.data;
        this.bedStatsDisplayLabel = `${start.toLocaleDateString('en-US')} to ${end.toLocaleDateString('en-US')}`;
      },
      error: (err: any) => console.error('Bed stats fetch failed', err)
    });
  }

  setTodayAsDefaultAndFetch(): void {
    const today = new Date();
    const earliest = new Date('2000-01-01');

    this.bedStatsRangeGroup.patchValue({ start: null, end: null }, { emitEvent: false });
    this.bedStatsDisplayLabel = '';

    console.log(`Fetching default bed stats from ${earliest.toISOString().split('T')[0]} to ${today.toISOString().split('T')[0]}...`);
    this.dashboardService.getBedStats(earliest.toISOString().split('T')[0], today.toISOString().split('T')[0])
      .subscribe({
        next: (response: { data: BedStats }) => {
          console.log('Default bed stats response:', response);
          this.bedStats = response.data;
        },
        error: (err: any) => console.error('Default bed stats fetch failed', err)
      });
  }

  resetDateRange(): void {
    this.setTodayAsDefaultAndFetch();
  }

  watchDateChanges(): void {
    this.bedStatsRangeGroup.valueChanges.subscribe(value => {
      if (value.start && value.end) {
        this.fetchBedStats();
      }
    });
  }
}
