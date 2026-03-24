import { TestBed } from '@angular/core/testing';

import { ThreatIntelService } from './threat-intel.service';

describe('ThreatIntelService', () => {
  let service: ThreatIntelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThreatIntelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
