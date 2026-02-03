import { TestBed } from '@angular/core/testing';

import { AutoCoder } from './auto-coder';

describe('AutoCoder', () => {
  let service: AutoCoder;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AutoCoder);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
