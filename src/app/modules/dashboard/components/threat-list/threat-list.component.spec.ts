import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatListComponent } from './threat-list.component';

describe('ThreatListComponent', () => {
  let component: ThreatListComponent;
  let fixture: ComponentFixture<ThreatListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatListComponent]
    });
    fixture = TestBed.createComponent(ThreatListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
