import { Injectable, Injector } from '@angular/core';
import { ErrorHandler } from '@angular/core';
import { ErrorLoggingService } from '../services/error-logging.service';

@Injectable({
  providedIn: 'root',
})
export class GlobalErrorHandler implements ErrorHandler {
  
  constructor(private injector: Injector) {}

  handleError(error: any) {
    const errorLoggingService = this.injector.get(ErrorLoggingService);
    
    // Log the error with AI solution
    errorLoggingService.logError(error, 'Global Error Handler');
    
    // Re-throw the error to prevent app crash but log it
    throw error;
  }
}
