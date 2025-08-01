import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingPageComponent } from './booking-page/booking-page.component';
import { MyBookingsComponent } from './mybookings/mybookings.component';
import { UserLayoutComponent } from './user-layout/user-layout.component';
import { AuthGuard } from 'src/app/Page/combine/guard/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    canActivate: [AuthGuard],              // ✅ Protect user route
    data: { role: 'User' },                // ✅ Set required role
    children: [
      { path: 'bookings', component: BookingPageComponent },
      { path: 'my-bookings', component: MyBookingsComponent },
      { path: '', redirectTo: 'bookings', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
