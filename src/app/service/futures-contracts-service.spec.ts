import { TestBed } from '@angular/core/testing';

import { FuturesContractsService } from './futures-contracts-service';

describe('FuturesContractsService', () => {
  let service: FuturesContractsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuturesContractsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
