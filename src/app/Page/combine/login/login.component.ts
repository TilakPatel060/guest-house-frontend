// src/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

 onLogin() {
  const payload = {
    username: this.username,
    password: this.password
  };

  this.authService.login(payload).subscribe({
  next: (res) => {
    this.authService.setUser(res);
    localStorage.setItem('userId', res.id); 
    localStorage.setItem('isLoggedIn', 'true');        
localStorage.setItem('userRole', res.role);  
    alert(res.message);

    if (res.role === 'Admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/user/bookings']);
    }
  },
  error: () => {
    this.errorMessage = 'Invalid username or password.';
  }
});

 }

  }

