import { Component } from '@angular/core';

@Component({
  selector: 'app-daily-timesheet-entry',
  standalone: false,
  templateUrl: './daily-timesheet-entry.component.html',
  styleUrl: './daily-timesheet-entry.component.css'
})
export class DailyTimesheetEntryComponent {
  date = new Date().toISOString().split('T')[0];
  project = '';
  task = '';
  startTime = '';
  endTime = '';
  totalHours = '';
  breakTime = '';
  description = '';
  status = 'Draft';

  calculateHours() {
    if (this.startTime && this.endTime) {
      const start = new Date(`1970-01-01T${this.startTime}:00`);
      const end = new Date(`1970-01-01T${this.endTime}:00`);
      let diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      if (this.breakTime) diff -= Number(this.breakTime) / 60;
      this.totalHours = diff.toFixed(2);
    }
  }

  saveDraft() {
    alert('Draft saved!');
  }

  submitApproval() {
    this.status = 'Submitted';
    alert('Timesheet submitted for approval!');
  }
}