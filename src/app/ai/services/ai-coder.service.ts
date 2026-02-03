// src/app/ai/services/ai-coder.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AiCoderService {
  private readonly OPENROUTER_API = 'https://openrouter.ai/api/v1/chat/completions';
  private readonly API_KEY = 'YOUR_OPENROUTER_KEY'; // Get from openrouter.ai

  private readonly FREE_MODELS = [
    'google/gemini-2.0-flash-exp:free',
    'meta-llama/llama-3.3-70b-instruct:free',
    'qwen/qwen-2.5-32b-instruct:free'
  ];

  async generateComponent(name: string, description: string): Promise<any> {
    const prompt = `
Create Angular 21 standalone component with these requirements:

Component Name: ${name}
Description: ${description}

Requirements:
1. Use Angular 21 standalone component
2. Use TypeScript with strict typing
3. Use modern Angular features (signals, inject(), takeUntilDestroyed)
4. Include error handling
5. Include responsive SCSS styling
6. Include Input/Output decorators if needed
7. Include proper lifecycle hooks

Generate code in this JSON format:
{
  "component": "typescript code here",
  "template": "html template here",
  "styles": "scss styles here",
  "explanation": "brief explanation"
}
`;

    const response = await this.callAi(prompt);
    
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch {
      return this.extractCodeBlocks(response);
    }

    return {
      component: '',
      template: '',
      styles: '',
      explanation: 'Failed to generate code'
    };
  }

  async generateService(name: string, methods: string[]): Promise<string> {
    const prompt = `
Generate Angular 21 service: ${name}

Methods needed: ${methods.join(', ')}

Requirements:
1. Use providedIn: 'root'
2. Use HttpClient with interceptors
3. Use RxJS operators (catchError, map, tap)
4. Include TypeScript interfaces
5. Include error handling
6. Include environment configuration
7. Use inject() function for dependencies

Return only TypeScript code.
`;

    return this.callAi(prompt);
  }

  async generateModule(name: string, components: string[]): Promise<string> {
    const prompt = `
Generate Angular 21 module: ${name}

Components to include: ${components.join(', ')}

Requirements:
1. Use standalone: false (traditional module)
2. Include proper imports (CommonModule, FormsModule, etc.)
3. Include providers if needed
4. Include routing if needed
5. Export components

Return only TypeScript code.
`;

    return this.callAi(prompt);
  }

  async fixCode(error: string, code: string): Promise<string> {
    const prompt = `
Fix this Angular 21 code:

Error: ${error}

Code to fix:
${code}

Provide corrected code only with explanation.
`;

    return this.callAi(prompt);
  }

  private async callAi(prompt: string): Promise<string> {
    try {
      const response = await fetch(this.OPENROUTER_API, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:4200',
          'X-Title': 'Angular AI Coder'
        },
        body: JSON.stringify({
          model: this.FREE_MODELS[0],
          messages: [{
            role: 'user',
            content: prompt
          }],
          max_tokens: 3000,
          temperature: 0.2
        })
      });

      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    } catch (error) {
      console.error('AI API error:', error);
      return this.getFallbackCode();
    }
  }

  private extractCodeBlocks(text: string): any {
    const result = {
      component: '',
      template: '',
      styles: '',
      explanation: 'Generated from code blocks'
    };

    // Extract TypeScript
    const tsMatch = text.match(/```typescript([\s\S]*?)```/);
    if (tsMatch) result.component = tsMatch[1].trim();

    // Extract HTML
    const htmlMatch = text.match(/```html([\s\S]*?)```/);
    if (htmlMatch) result.template = htmlMatch[1].trim();

    // Extract SCSS
    const scssMatch = text.match(/```scss([\s\S]*?)```/);
    if (scssMatch) result.styles = scssMatch[1].trim();

    return result;
  }

  private getFallbackCode(): string {
    return `// Fallback code - AI service unavailable
import { Component } from '@angular/core';

@Component({
  selector: 'app-fallback',
  template: '<p>AI service temporary unavailable</p>'
})
export class FallbackComponent {}`;
  }
}