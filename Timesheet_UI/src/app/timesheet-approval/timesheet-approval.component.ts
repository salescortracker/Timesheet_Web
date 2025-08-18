import { Component } from '@angular/core';

@Component({
  selector: 'app-timesheet-approval',
  standalone: false,
  templateUrl: './timesheet-approval.component.html',
  styleUrl: './timesheet-approval.component.css'
})
export class TimesheetApprovalComponent {

  timesheets = [
    { date: '2025-08-15', employee: 'John Doe', project: 'Project A', task: 'Design', hours: 8, status: 'Pending' },
    { date: '2025-08-15', employee: 'Jane Smith', project: 'Project B', task: 'Development', hours: 7, status: 'Pending' }
  ];
  
  showRejectPopup = false;
  rejectStatus = 'Rejected';
  rejectComment = '';
  selectedTimesheet: any;

  approve(ts: any) { ts.status = 'Approved'; }
  bulkApprove() { this.timesheets.forEach(ts => ts.status = 'Approved'); }
  openRejectPopup(ts: any) { this.selectedTimesheet = ts; this.showRejectPopup = true; }
  closeRejectPopup() { this.showRejectPopup = false; }
  reject() { this.selectedTimesheet.status = this.rejectStatus; this.showRejectPopup = false; }
}
