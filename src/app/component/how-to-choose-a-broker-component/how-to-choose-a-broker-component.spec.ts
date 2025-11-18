import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowToChooseABrokerComponent } from './how-to-choose-a-broker-component';

describe('HowToChooseABrokerComponent', () => {
  let component: HowToChooseABrokerComponent;
  let fixture: ComponentFixture<HowToChooseABrokerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowToChooseABrokerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowToChooseABrokerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
