import { TestBed } from '@angular/core/testing';

import { CurrencyPairsService } from './currency-pairs-service';

describe('CurrencyPairsService', () => {
  let service: CurrencyPairsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyPairsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
