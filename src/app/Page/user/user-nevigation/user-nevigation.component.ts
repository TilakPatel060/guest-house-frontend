import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-nevigation',
  templateUrl: './user-nevigation.component.html',
  styleUrls: ['./user-nevigation.component.css']
})
export class UserNevigationComponent {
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