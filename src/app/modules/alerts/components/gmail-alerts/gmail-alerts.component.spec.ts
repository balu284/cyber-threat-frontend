import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GmailAlertsComponent } from './gmail-alerts.component';

describe('GmailAlertsComponent', () => {
  let component: GmailAlertsComponent;
  let fixture: ComponentFixture<GmailAlertsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GmailAlertsComponent]
    });
    fixture = TestBed.createComponent(GmailAlertsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
