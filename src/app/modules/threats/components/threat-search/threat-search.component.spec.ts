import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatSearchComponent } from './threat-search.component';

describe('ThreatSearchComponent', () => {
  let component: ThreatSearchComponent;
  let fixture: ComponentFixture<ThreatSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatSearchComponent]
    });
    fixture = TestBed.createComponent(ThreatSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
