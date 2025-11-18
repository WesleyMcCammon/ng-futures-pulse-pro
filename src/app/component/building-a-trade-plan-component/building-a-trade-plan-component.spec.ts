import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildingATradePlanComponent } from './building-a-trade-plan-component';

describe('BuildingATradePlanComponent', () => {
  let component: BuildingATradePlanComponent;
  let fixture: ComponentFixture<BuildingATradePlanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildingATradePlanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuildingATradePlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
