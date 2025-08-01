import { Component, OnInit  } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent implements OnInit {
  loggedInUserName: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('loggedInUser');
    console.log('User from localStorage:', user);
    if (user) {
      const parsedUser = JSON.parse(user);
      this.loggedInUserName = parsedUser.name || parsedUser.email || 'User';
      console.log("Logged in user:", this.loggedInUserName); 
    } else {
      console.log("No user found in localStorage");;
    }
  }
  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }
}