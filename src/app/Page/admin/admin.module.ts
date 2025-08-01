import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// ✅ Import Routing Module
import { AdminRoutingModule } from './admin-routing.module';

// ✅ Angular Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatOptionModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';

// ✅ Components
import { AdminComponent } from './admin.component';
import { ReportComponent } from './reports/reports.component';
import { ReservationComponent } from './reservation/reservation.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PendingsComponent } from './pendings/pendings.component';
import { GuesthouseComponent } from './guest-house-master/guest-house-master.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { AdminNavComponent } from './admin-navigation/admin-navigation.component';
import { EditReservationDialogComponent } from './reservation/edit-reservation-dialog/edit-reservation-dialog.component';


@NgModule({
  declarations: [
    AdminComponent,
    ReportComponent,
    ReservationComponent,
    DashboardComponent,
    PendingsComponent,
    GuesthouseComponent,
    AdminLayoutComponent,
    AdminNavComponent,
    EditReservationDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    AdminRoutingModule, // ✅ VERY IMPORTANT
    FormsModule,
    ReactiveFormsModule,

    // ✅ Angular Material Modules
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatOptionModule,
    MatCheckboxModule,
    MatRadioModule,
    MatStepperModule,
    MatDialogModule,
    MatPaginatorModule,
    MatCardModule,
    MatToolbarModule
  ]
})
export class AdminModule { }
