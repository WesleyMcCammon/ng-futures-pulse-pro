import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MistakesToAvoidComponent } from './mistakes-to-avoid-component';

describe('MistakesToAvoidComponent', () => {
  let component: MistakesToAvoidComponent;
  let fixture: ComponentFixture<MistakesToAvoidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MistakesToAvoidComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MistakesToAvoidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
