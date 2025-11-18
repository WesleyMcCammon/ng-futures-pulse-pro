import { TestBed } from '@angular/core/testing';

import { EducationResourceService } from './education-resource-service';

describe('EducationResourceService', () => {
  let service: EducationResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EducationResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
