import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatEventsComponent } from './threat-events.component';

describe('ThreatEventsComponent', () => {
  let component: ThreatEventsComponent;
  let fixture: ComponentFixture<ThreatEventsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatEventsComponent]
    });
    fixture = TestBed.createComponent(ThreatEventsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
