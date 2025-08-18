import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TimesheetSignupComponent } from './timesheet-signup/timesheet-signup.component';
import { TimesheetMainDashboardComponent } from './timesheet-main-dashboard/timesheet-main-dashboard.component';
import { DailyTimesheetEntryComponent } from './daily-timesheet-entry/daily-timesheet-entry.component';
import { TimesheetApprovalComponent } from './timesheet-approval/timesheet-approval.component';
import { ProjectManagementComponent } from './project-management/project-management.component';
import { ReportsComponent } from './reports/reports.component';
import { TimesheetLoginComponentComponent } from './timesheet-login-component/timesheet-login-component.component';

const routes: Routes = [
  { path: '', component: TimesheetLoginComponentComponent },
  { path: 'signup', component: TimesheetSignupComponent },
  {
    path: 'dashboard',
    component: TimesheetMainDashboardComponent,
    children: [   // ✅ FIX: Wrap children here
      { 
        path: 'daily-entry', 
        component: DailyTimesheetEntryComponent, 
        data: { roles: ['Employee', 'Manager', 'Admin'] } 
      },
      { 
        path: 'approval', 
        component: TimesheetApprovalComponent, 
        data: { roles: ['Manager', 'Admin'] } 
      },
      { 
        path: 'projects', 
        component: ProjectManagementComponent, 
        data: { roles: ['Manager', 'Admin'] } 
      },
      { 
        path: 'reports', 
        component: ReportsComponent, 
        data: { roles: ['Employee', 'Manager', 'Admin'] } 
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
