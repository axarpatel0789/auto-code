import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorLoggingService } from '../services/error-logging.service';

export const httpErrorInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorLoggingService = inject(ErrorLoggingService);
  
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const errorMessage = error.message || 'HTTP Error';
      
      // Log the HTTP error with context
      errorLoggingService.logError(
        { 
          message: errorMessage,
          status: error.status,
          url: error.url
        }, 
        `HTTP Request: ${req.method} ${req.url}`
      );
      
      return throwError(() => error);
    })
  );
};
