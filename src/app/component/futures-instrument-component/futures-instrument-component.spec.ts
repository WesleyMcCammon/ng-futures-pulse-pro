import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuturesInstrumentComponent } from './futures-instrument-component';

describe('FuturesInstrumentComponent', () => {
  let component: FuturesInstrumentComponent;
  let fixture: ComponentFixture<FuturesInstrumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuturesInstrumentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuturesInstrumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
