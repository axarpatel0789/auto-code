import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutoCoder {
   private readonly OPENROUTER_API = 'https://openrouter.ai/api/v1/chat/completions';
  private readonly API_KEY = 'sk-or-v1-...'; // Free from openrouter.ai
  
  // Free models available:
  private readonly FREE_MODELS = [
    'google/gemini-2.0-flash-exp:free',
    'meta-llama/llama-3.1-8b-instruct:free',
    'qwen/qwen-2.5-32b-instruct:free'
  ];

  async generateComponent(requirements: string): Promise<string> {
    const prompt = `
Generate Angular 21 component code with these requirements:
${requirements}

Include:
1. TypeScript component with proper decorator
2. HTML template with Angular directives
3. SCSS styles
4. Input/Output decorators if needed
5. OnInit implementation if needed
6. Error handling

Format as: \`\`\`typescript [code] \`\`\` \`\`\`html [code] \`\`\` \`\`\`scss [code] \`\`\`
`;

    return this.callOpenRouter(prompt);
  }

  async generateService(serviceName: string, methods: string[]): Promise<string> {
    const prompt = `
Generate Angular 21 service "${serviceName}" with these methods: ${methods.join(', ')}

Include:
1. Injectable decorator
2. HttpClient injection
3. TypeScript interfaces
4. Error handling
5. RxJS operators
6. Environment configuration

Format as TypeScript code block.
`;

    return this.callOpenRouter(prompt);
  }

  async fixErrorInCode(error: string, code: string): Promise<string> {
    const prompt = `
Fix this Angular 21 code error:

Error: ${error}

Code:
${code}

Provide corrected code only.
`;

    return this.callOpenRouter(prompt);
  }

  private async callOpenRouter(prompt: string): Promise<string> {
    try {
      const response = await fetch(this.OPENROUTER_API, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:4200',
          'X-Title': 'Angular Auto-Coder'
        },
        body: JSON.stringify({
          model: this.FREE_MODELS[0], // Use first free model
          messages: [{
            role: 'user',
            content: prompt
          }],
          max_tokens: 2000,
          temperature: 0.2
        })
      });

      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    } catch (error) {
      throw new Error(`OpenRouter API failed: ${error}`);
    }
  }
}
