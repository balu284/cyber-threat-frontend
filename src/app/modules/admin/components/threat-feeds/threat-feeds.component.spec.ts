import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatFeedsComponent } from './threat-feeds.component';

describe('ThreatFeedsComponent', () => {
  let component: ThreatFeedsComponent;
  let fixture: ComponentFixture<ThreatFeedsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatFeedsComponent]
    });
    fixture = TestBed.createComponent(ThreatFeedsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
