import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatSeverityBadgeComponent } from './threat-severity-badge.component';

describe('ThreatSeverityBadgeComponent', () => {
  let component: ThreatSeverityBadgeComponent;
  let fixture: ComponentFixture<ThreatSeverityBadgeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatSeverityBadgeComponent]
    });
    fixture = TestBed.createComponent(ThreatSeverityBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
