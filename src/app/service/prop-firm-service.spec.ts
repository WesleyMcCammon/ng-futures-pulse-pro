import { TestBed } from '@angular/core/testing';

import { PropFirmService } from './prop-firm-service';

describe('PropFirmService', () => {
  let service: PropFirmService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PropFirmService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
