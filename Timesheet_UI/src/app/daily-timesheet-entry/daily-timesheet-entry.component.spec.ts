import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyTimesheetEntryComponent } from './daily-timesheet-entry.component';

describe('DailyTimesheetEntryComponent', () => {
  let component: DailyTimesheetEntryComponent;
  let fixture: ComponentFixture<DailyTimesheetEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DailyTimesheetEntryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyTimesheetEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
