import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradingSoftwareComponent } from './trading-software-component';

describe('TradingSoftwareComponent', () => {
  let component: TradingSoftwareComponent;
  let fixture: ComponentFixture<TradingSoftwareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradingSoftwareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradingSoftwareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
