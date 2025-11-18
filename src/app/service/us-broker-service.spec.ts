import { TestBed } from '@angular/core/testing';

import { UsBrokerService } from './us-broker-service';

describe('UsBrokerService', () => {
  let service: UsBrokerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsBrokerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
