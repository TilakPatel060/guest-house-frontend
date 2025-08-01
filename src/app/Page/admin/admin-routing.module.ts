import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ReservationComponent } from './reservation/reservation.component';
import { PendingsComponent } from './pendings/pendings.component';
import { GuesthouseComponent } from './guest-house-master/guest-house-master.component';
import { ReportComponent } from './reports/reports.component';
import { AuthGuard } from 'src/app/Page/combine/guard/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],                // ✅ Protect admin route
    data: { role: 'Admin' },                 // ✅ Set required role
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'reservation', component: ReservationComponent },
      { path: 'pendings', component: PendingsComponent },
      { path: 'guest-house-master', component: GuesthouseComponent },
      { path: 'reports', component: ReportComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
