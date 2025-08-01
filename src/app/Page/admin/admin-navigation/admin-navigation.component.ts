import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-navigation',
  templateUrl: './admin-navigation.component.html',
  styleUrls: ['./admin-navigation.component.css']
})
export class AdminNavComponent {
  constructor(private router: Router) {}

  logout() {
  localStorage.clear();
  this.router.navigate(['/login'], { replaceUrl: true });

  // Disable back button
  history.pushState(null, '', location.href);
  window.onpopstate = function () {
    history.go(1);
  };
}
}
