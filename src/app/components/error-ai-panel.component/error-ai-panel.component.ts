import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ErrorLoggingService } from '../../core/services/error-logging.service';
import { Subscription } from 'rxjs';

interface ErrorEntry {
  id: string;
  timestamp: string;
  context: string;
  message: string;
  aiSolution: string;
  resolved: boolean;
}

@Component({
  selector: 'app-error-ai-panel',
  imports: [CommonModule],
  templateUrl: './error-ai-panel.component.html',
  styleUrl: './error-ai-panel.component.css',
})
export class ErrorAiPanelComponent implements OnInit, OnDestroy {
  errors: ErrorEntry[] = [];
  isVisible = false;
  private subscription?: Subscription;

  constructor(private errorLoggingService: ErrorLoggingService) {}

  ngOnInit() {
    // Listen for new errors
    this.subscription = this.errorLoggingService.getErrors().subscribe(errors => {
      this.errors = errors;
      if (errors.length > 0) {
        this.isVisible = true;
      }
    });
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  togglePanel() {
    this.isVisible = !this.isVisible;
  }

  markAsResolved(errorId: string) {
    this.errorLoggingService.markAsResolved(errorId);
  }

  clearAllErrors() {
    this.errorLoggingService.clearErrors();
    this.errors = [];
    this.isVisible = false;
  }

  getUnresolvedCount(): number {
    return this.errors.filter(e => !e.resolved).length;
  }
}
