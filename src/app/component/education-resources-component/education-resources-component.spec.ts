import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducationResourcesComponent } from './education-resources-component';

describe('EducationResourcesComponent', () => {
  let component: EducationResourcesComponent;
  let fixture: ComponentFixture<EducationResourcesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationResourcesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducationResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
