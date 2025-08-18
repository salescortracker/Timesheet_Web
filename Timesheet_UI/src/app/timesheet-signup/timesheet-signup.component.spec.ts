import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimesheetSignupComponent } from './timesheet-signup.component';

describe('TimesheetSignupComponent', () => {
  let component: TimesheetSignupComponent;
  let fixture: ComponentFixture<TimesheetSignupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TimesheetSignupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimesheetSignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
