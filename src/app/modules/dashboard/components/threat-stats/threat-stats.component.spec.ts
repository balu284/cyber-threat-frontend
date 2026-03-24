import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatStatsComponent } from './threat-stats.component';

describe('ThreatStatsComponent', () => {
  let component: ThreatStatsComponent;
  let fixture: ComponentFixture<ThreatStatsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatStatsComponent]
    });
    fixture = TestBed.createComponent(ThreatStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
