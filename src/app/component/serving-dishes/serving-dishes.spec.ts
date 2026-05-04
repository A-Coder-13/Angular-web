import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServingDishes } from './serving-dishes';

describe('ServingDishes', () => {
  let component: ServingDishes;
  let fixture: ComponentFixture<ServingDishes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServingDishes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServingDishes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
