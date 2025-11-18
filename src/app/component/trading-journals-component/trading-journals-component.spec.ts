import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradingJournalsComponent } from './trading-journals-component';

describe('TradingJournalsComponent', () => {
  let component: TradingJournalsComponent;
  let fixture: ComponentFixture<TradingJournalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradingJournalsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradingJournalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
