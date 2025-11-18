import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopUsBrokersComponent } from './top-us-brokers-component';

describe('TopUsBrokersComponent', () => {
  let component: TopUsBrokersComponent;
  let fixture: ComponentFixture<TopUsBrokersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopUsBrokersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopUsBrokersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
