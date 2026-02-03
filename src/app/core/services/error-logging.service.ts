// src/app/core/services/error-logging.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

interface ErrorEntry {
  id: string;
  timestamp: string;
  context: string;
  message: string;
  stack: string;
  url: string;
  aiSolution: string;
  resolved: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorLoggingService {
  private errors: ErrorEntry[] = [];
  private errorsSubject = new BehaviorSubject<ErrorEntry[]>([]);
  private aiCache = new Map<string, string>();
  
  // Use OpenRouter for error solutions
  private readonly AI_API_KEY = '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';
  private readonly AI_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

  constructor(private http: HttpClient) {
    const stored = localStorage.getItem('appErrors');
    if (stored) {
      this.errors = JSON.parse(stored);
      this.errorsSubject.next(this.errors);
    }
  }

  getErrors(): Observable<ErrorEntry[]> {
    return this.errorsSubject.asObservable();
  }

  async logError(error: any, context: string) {
    const errorEntry: ErrorEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      context,
      message: error.message || error.toString() || JSON.stringify(error),
      stack: error.stack || '',
      url: window.location.href,
      aiSolution: await this.getAiSolution(error),
      resolved: false
    };

    this.errors.push(errorEntry);
    
    // Keep only last 100 errors
    if (this.errors.length > 100) {
      this.errors = this.errors.slice(-100);
    }
    
    this.saveErrors();
    
    // Send to backend
    this.sendToBackend(errorEntry);
    
    // Log to console with AI solution
    this.logWithSolution(errorEntry);
    
    // Notify subscribers
    this.errorsSubject.next(this.errors);
    
    return errorEntry;
  }

  private async getAiSolution(error: any): Promise<string> {
    const message = error.message || error.toString() || JSON.stringify(error);
    const cacheKey = message.substring(0, 100);
    
    if (this.aiCache.has(cacheKey)) {
      return this.aiCache.get(cacheKey) || '';
    }

    try {
      const solution = await this.callAiApi(message);
      this.aiCache.set(cacheKey, solution);
      return solution;
    } catch {
      return this.getLocalSolution(message);
    }
  }

  private async callAiApi(errorMessage: string): Promise<string> {
    try {
      const response = await fetch(this.AI_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.AI_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:4200'
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-exp:free',
          messages: [{
            role: 'user',
            content: `One-line Angular solution for: ${errorMessage}`
          }],
          max_tokens: 100
        })
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'Check console';
    } catch {
      return 'AI service unavailable';
    }
  }

  private getLocalSolution(message: string): string {
    const solutions: Record<string, string> = {
      'Cannot read': 'Fix: Use optional chaining (?.)',
      'undefined is not': 'Fix: Check if function exists',
      'NullInjector': 'Fix: Add service to providers',
      '404': 'Fix: Check API endpoint',
      'Http failure': 'Fix: Open Network tab',
      'CORS': 'Fix: Configure CORS on server',
      'TypeError': 'Fix: Add type checking',
      'ExpressionChanged': 'Fix: Use setTimeout()'
    };

    const msgLower = message.toLowerCase();
    for (const [key, solution] of Object.entries(solutions)) {
      if (msgLower.includes(key.toLowerCase())) {
        return solution;
      }
    }

    return 'Check browser console for details';
  }

  private sendToBackend(error: ErrorEntry) {
    this.http.post('/api/errors', error).subscribe({
      error: (err) => console.warn('Failed to send error:', err)
    });
  }

  private logWithSolution(error: ErrorEntry) {
    console.group('🚨 Error with AI Solution');
    console.error('Message:', error.message);
    console.error('Context:', error.context);
    if (error.aiSolution) {
      console.info('🤖 AI Fix:', error.aiSolution);
    }
    if (error.stack) {
      console.info('Stack:', error.stack);
    }
    console.groupEnd();
  }

  private saveErrors() {
    localStorage.setItem('appErrors', JSON.stringify(this.errors));
  }

  markAsResolved(errorId: string) {
    const error = this.errors.find(e => e.id === errorId);
    if (error) {
      error.resolved = true;
      this.saveErrors();
      this.errorsSubject.next(this.errors);
    }
  }

  clearErrors() {
    this.errors = [];
    localStorage.removeItem('appErrors');
    this.errorsSubject.next(this.errors);
  }
}
