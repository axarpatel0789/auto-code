// src/app/ai/components/ai-assistant/ai-assistant.component.ts
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AiCoderService } from '../../ai/services/ai-coder.service';
import { CodePreviewComponent } from '../../shared/components/code-preview.component/code-preview.component';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule, CodePreviewComponent],
  templateUrl: './ai-assistant.component.html',
  styleUrls: ['./ai-assistant.component.css']
})
export class AiAssistantComponent implements OnInit {
  // State signals
  componentName = signal('');
  componentDescription = signal('');
  generating = signal(false);
  generatedCode = signal<any>(null);
  
  // Service names
  serviceName = signal('');
  serviceMethods = signal<string[]>([]);
  serviceMethodInput = signal('');
  
  // Generated code
  codePreview = signal('');
  activeTab = signal<'component' | 'service' | 'module'>('component');
  
  // Stats
  generationCount = signal(0);
  lastGenerated = signal<Date | null>(null);

  constructor(private aiCoder: AiCoderService) {}

  ngOnInit() {
    // Load previous generation count
    const count = localStorage.getItem('ai_gen_count');
    if (count) this.generationCount.set(parseInt(count));
  }

  async generateComponent() {
    if (!this.componentName() || !this.componentDescription()) {
      alert('Please enter component name and description');
      return;
    }

    this.generating.set(true);
    
    try {
      const result = await this.aiCoder.generateComponent(
        this.componentName(),
        this.componentDescription()
      );
      
      this.generatedCode.set(result);
      this.codePreview.set(result.component);
      
      // Update stats
      this.updateGenerationStats();
      
      // Auto-save to localStorage
      this.saveGeneratedCode(result);
      
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate component. Please try again.');
    } finally {
      this.generating.set(false);
    }
  }

  async generateService() {
    if (!this.serviceName()) {
      alert('Please enter service name');
      return;
    }

    this.generating.set(true);
    
    try {
      const methods = this.serviceMethods();
      if (methods.length === 0) {
        methods.push('getData', 'postData', 'updateData', 'deleteData');
      }
      
      const code = await this.aiCoder.generateService(
        this.serviceName(),
        methods
      );
      
      this.codePreview.set(code);
      this.updateGenerationStats();
      
    } catch (error) {
      console.error('Service generation failed:', error);
    } finally {
      this.generating.set(false);
    }
  }

  addServiceMethod() {
    if (this.serviceMethodInput().trim()) {
      this.serviceMethods.update(methods => [...methods, this.serviceMethodInput().trim()]);
      this.serviceMethodInput.set('');
    }
  }

  removeServiceMethod(index: number) {
    this.serviceMethods.update(methods => methods.filter((_, i) => i !== index));
  }

  downloadCode() {
    const code = this.codePreview();
    if (!code) return;

    const blob = new Blob([code], { type: 'text/typescript' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.componentName() || 'generated'}.ts`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  copyToClipboard() {
    navigator.clipboard.writeText(this.codePreview()).then(() => {
      alert('Code copied to clipboard!');
    });
  }

  private updateGenerationStats() {
    this.generationCount.update(count => {
      const newCount = count + 1;
      localStorage.setItem('ai_gen_count', newCount.toString());
      return newCount;
    });
    this.lastGenerated.set(new Date());
  }

  private saveGeneratedCode(code: any) {
    const saved = JSON.parse(localStorage.getItem('ai_generated_code') || '[]');
    saved.push({
      timestamp: new Date().toISOString(),
      name: this.componentName(),
      code: code
    });
    localStorage.setItem('ai_generated_code', JSON.stringify(saved.slice(-20))); // Keep last 20
  }
}