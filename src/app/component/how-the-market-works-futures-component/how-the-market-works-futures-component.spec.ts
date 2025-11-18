import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowTheMarketWorksFuturesComponent } from './how-the-market-works-futures-component';

describe('HowTheMarketWorksFuturesComponent', () => {
  let component: HowTheMarketWorksFuturesComponent;
  let fixture: ComponentFixture<HowTheMarketWorksFuturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowTheMarketWorksFuturesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowTheMarketWorksFuturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
