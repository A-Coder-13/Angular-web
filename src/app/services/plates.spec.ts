import { TestBed } from '@angular/core/testing';

import { Plates } from './plates';

describe('Plates', () => {
  let service: Plates;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Plates);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
