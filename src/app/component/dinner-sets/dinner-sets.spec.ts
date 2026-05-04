import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DinnerSets } from './dinner-sets';

describe('DinnerSets', () => {
  let component: DinnerSets;
  let fixture: ComponentFixture<DinnerSets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DinnerSets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DinnerSets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
