import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Plates } from './plates';

describe('Plates', () => {
  let component: Plates;
  let fixture: ComponentFixture<Plates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Plates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Plates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
