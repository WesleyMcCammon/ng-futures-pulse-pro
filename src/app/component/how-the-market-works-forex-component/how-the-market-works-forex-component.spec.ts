import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowTheMarketWorksForexComponent } from './how-the-market-works-forex-component';

describe('HowTheMarketWorksForexComponent', () => {
  let component: HowTheMarketWorksForexComponent;
  let fixture: ComponentFixture<HowTheMarketWorksForexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowTheMarketWorksForexComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowTheMarketWorksForexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
