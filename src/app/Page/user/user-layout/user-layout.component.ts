// src/app/components/user-layout/user-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {
  loggedInUserName: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      const parsedUser = JSON.parse(user);
      this.loggedInUserName = parsedUser.name || parsedUser.email || 'User';
      console.log("Logged in user:", this.loggedInUserName);
    } else {
      console.log("No user found in localStorage");
    }
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
