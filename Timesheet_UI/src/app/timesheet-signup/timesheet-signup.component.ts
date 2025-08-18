import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-timesheet-signup',
  standalone: false,
  templateUrl: './timesheet-signup.component.html',
  styleUrl: './timesheet-signup.component.css'
})
export class TimesheetSignupComponent {

  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';
  role = '';
  department = '';
  phone = '';

  constructor(private router: Router) {}

  signup() {
    if (!this.fullName || !this.email || !this.password || !this.confirmPassword || !this.role || !this.department) {
      alert('Please fill all fields');
      return;
    }
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    this.router.navigate(['/']);
  }
}
