import { TestBed } from '@angular/core/testing';

import { AiErrorSolverService } from './ai-error-solver.service';

describe('AiErrorSolverService', () => {
  let service: AiErrorSolverService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AiErrorSolverService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
