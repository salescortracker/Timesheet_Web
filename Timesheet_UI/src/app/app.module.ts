import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TimesheetMainDashboardComponent } from './timesheet-main-dashboard/timesheet-main-dashboard.component';
import { TimesheetLoginComponentComponent } from './timesheet-login-component/timesheet-login-component.component';
import { TimesheetSignupComponent } from './timesheet-signup/timesheet-signup.component';
import { DailyTimesheetEntryComponent } from './daily-timesheet-entry/daily-timesheet-entry.component';
import { TimesheetApprovalComponent } from './timesheet-approval/timesheet-approval.component';
import { ProjectManagementComponent } from './project-management/project-management.component';
import { ReportsComponent } from './reports/reports.component';

@NgModule({
  declarations: [
    AppComponent,
    TimesheetMainDashboardComponent,
    TimesheetLoginComponentComponent,
    TimesheetSignupComponent,
    DailyTimesheetEntryComponent,
    TimesheetApprovalComponent,
    ProjectManagementComponent,
    ReportsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
