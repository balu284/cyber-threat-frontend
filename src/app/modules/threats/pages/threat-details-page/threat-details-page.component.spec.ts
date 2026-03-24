import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatDetailsPageComponent } from './threat-details-page.component';

describe('ThreatDetailsPageComponent', () => {
  let component: ThreatDetailsPageComponent;
  let fixture: ComponentFixture<ThreatDetailsPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatDetailsPageComponent]
    });
    fixture = TestBed.createComponent(ThreatDetailsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
