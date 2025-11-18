import { TestBed } from '@angular/core/testing';

import { TradingSoftwareService } from './trading-software-service';

describe('TradingSoftwareService', () => {
  let service: TradingSoftwareService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradingSoftwareService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
