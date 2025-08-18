import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimesheetMainDashboardComponent } from './timesheet-main-dashboard.component';

describe('TimesheetMainDashboardComponent', () => {
  let component: TimesheetMainDashboardComponent;
  let fixture: ComponentFixture<TimesheetMainDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TimesheetMainDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimesheetMainDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
