import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartIndicatorsComponent } from './chart-indicators-component';

describe('ChartIndicatorsComponent', () => {
  let component: ChartIndicatorsComponent;
  let fixture: ComponentFixture<ChartIndicatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartIndicatorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartIndicatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
