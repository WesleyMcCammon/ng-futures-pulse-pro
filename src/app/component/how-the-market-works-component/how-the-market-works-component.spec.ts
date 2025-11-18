import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowTheMarketWorksComponent } from './how-the-market-works-component';

describe('HowTheMarketWorksComponent', () => {
  let component: HowTheMarketWorksComponent;
  let fixture: ComponentFixture<HowTheMarketWorksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowTheMarketWorksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowTheMarketWorksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
