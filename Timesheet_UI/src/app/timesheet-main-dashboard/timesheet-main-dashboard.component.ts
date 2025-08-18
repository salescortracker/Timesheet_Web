import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-timesheet-main-dashboard',
  standalone: false,
  templateUrl: './timesheet-main-dashboard.component.html',
  styleUrl: './timesheet-main-dashboard.component.css'
})
export class TimesheetMainDashboardComponent {
role: string = '';
  userName: string = '';
  dateTime: Date = new Date();
  isPrivilegedUser: boolean = false;

  constructor(private router: Router) {
    // Keep updating time every second
    setInterval(() => {
      this.dateTime = new Date();
    }, 1000);
  }

  ngOnInit(): void {
    // Load user info from local storage (set during login)
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      this.userName = user.username;
      this.role = user.role;

      // ✅ Define privileged roles
      this.isPrivilegedUser = ['Admin', 'Manager', 'HR'].includes(this.role);
    } else {
      // If no user data, redirect to login
      this.router.navigate(['/']);
    }
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }
}
