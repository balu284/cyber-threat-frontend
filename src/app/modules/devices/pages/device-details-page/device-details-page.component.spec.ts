import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceDetailsPageComponent } from './device-details-page.component';

describe('DeviceDetailsPageComponent', () => {
  let component: DeviceDetailsPageComponent;
  let fixture: ComponentFixture<DeviceDetailsPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeviceDetailsPageComponent]
    });
    fixture = TestBed.createComponent(DeviceDetailsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
