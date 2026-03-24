import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreatsListPageComponent } from './threats-list-page.component';

describe('ThreatsListPageComponent', () => {
  let component: ThreatsListPageComponent;
  let fixture: ComponentFixture<ThreatsListPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreatsListPageComponent]
    });
    fixture = TestBed.createComponent(ThreatsListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
