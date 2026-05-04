import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cups } from './cups';

describe('Cups', () => {
  let component: Cups;
  let fixture: ComponentFixture<Cups>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cups]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cups);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
