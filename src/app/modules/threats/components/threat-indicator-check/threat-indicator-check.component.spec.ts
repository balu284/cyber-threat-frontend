import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatIndicatorCheckComponent } from './threat-indicator-check.component';

describe('ThreatIndicatorCheckComponent', () => {
  let component: ThreatIndicatorCheckComponent;
  let fixture: ComponentFixture<ThreatIndicatorCheckComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatIndicatorCheckComponent]
    });
    fixture = TestBed.createComponent(ThreatIndicatorCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
