import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-timesheet-login-component',
  standalone: false,
  templateUrl: './timesheet-login-component.component.html',
  styleUrl: './timesheet-login-component.component.css'
})
export class TimesheetLoginComponentComponent {

  email = '';
  password = '';
  role = '';
  username: any;

  constructor(private router: Router) {}
login() {
  const user = {
    username: this.username,
    role: 'Admin', // or 'Manager', 'Employee'
  };
  localStorage.setItem('user', JSON.stringify(user));
  this.router.navigate(['/dashboard']);
}

}
