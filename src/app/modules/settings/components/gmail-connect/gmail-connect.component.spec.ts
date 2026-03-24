import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GmailConnectComponent } from './gmail-connect.component';

describe('GmailConnectComponent', () => {
  let component: GmailConnectComponent;
  let fixture: ComponentFixture<GmailConnectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GmailConnectComponent]
    });
    fixture = TestBed.createComponent(GmailConnectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
