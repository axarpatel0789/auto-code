import { TestBed } from '@angular/core/testing';

import { AiCoderService } from './ai-coder.service';

describe('AiCoderService', () => {
  let service: AiCoderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AiCoderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
