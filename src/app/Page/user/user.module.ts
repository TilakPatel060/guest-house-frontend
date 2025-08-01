import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';


import { UserNevigationComponent } from './user-nevigation/user-nevigation.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { UserLayoutComponent } from './user-layout/user-layout.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';

import { MyBookingsComponent } from './mybookings/mybookings.component';
import { MatPaginatorModule } from '@angular/material/paginator';

import { UserComponent } from './user.component';

import { RouterModule } from '@angular/router';
import { BookingPageComponent } from './booking-page/booking-page.component';

@NgModule({
  declarations: [
    
    MyBookingsComponent,
    UserNevigationComponent,
    UserComponent,
    UserLayoutComponent,
     BookingPageComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatPaginatorModule,
    MatTableModule,
    FormsModule,
    MatStepperModule,
     MatOptionModule,
    MatRadioModule,
    MatCheckboxModule,
    
    RouterModule,
    MatDialogModule

  ]
})
export class UserModule { }