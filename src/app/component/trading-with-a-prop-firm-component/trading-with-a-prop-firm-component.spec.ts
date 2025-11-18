import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradingWithAPropFirmComponent } from './trading-with-a-prop-firm-component';

describe('TradingWithAPropFirmComponent', () => {
  let component: TradingWithAPropFirmComponent;
  let fixture: ComponentFixture<TradingWithAPropFirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradingWithAPropFirmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradingWithAPropFirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
