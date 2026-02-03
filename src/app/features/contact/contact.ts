import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ErrorLoggingService } from '../../core/services/error-logging.service';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  users = [
    {name: 'akash', email: 'akash@gmail.com'}
  ]

  constructor(private errorLogging: ErrorLoggingService) {}

  // Test function to trigger a runtime error
  triggerTestError() {
    throw new Error('This is a test error to verify error handling works correctly!');
  }

  // Test function to trigger an HTTP error
  triggerHttpError() {
    // This will fail and be caught by the HTTP interceptor
    fetch('https://invalid-url-that-does-not-exist.test/api')
      .catch(error => {
        // The HTTP interceptor will catch this
        throw error;
      });
  }

  // Async function that throws an error
  async triggerAsyncError() {
    await new Promise(resolve => setTimeout(resolve, 100));
    throw new Error('Async error occurred in Contact component!');
  }
}
