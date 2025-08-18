import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimesheetLoginComponentComponent } from './timesheet-login-component.component';

describe('TimesheetLoginComponentComponent', () => {
  let component: TimesheetLoginComponentComponent;
  let fixture: ComponentFixture<TimesheetLoginComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TimesheetLoginComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimesheetLoginComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
