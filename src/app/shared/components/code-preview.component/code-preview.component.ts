// src/app/shared/components/code-preview/code-preview.component.ts
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
// import hljs from 'highlight.js/lib/core';
// import typescript from 'highlight.js/lib/languages/typescript';
// import xml from 'highlight.js/lib/languages/xml';
// import scss from 'highlight.js/lib/languages/scss';

@Component({
  selector: 'app-code-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './code-preview.component.html',
  styleUrls: ['./code-preview.component.css']
})
export class CodePreviewComponent implements OnChanges {
  @Input() code = '';
  @Input() language: 'typescript' | 'html' | 'scss' = 'typescript';
  
  highlightedCode = '';

  // constructor() {
  //   // Register languages
  //   hljs.registerLanguage('typescript', typescript);
  //   hljs.registerLanguage('xml', xml);
  //   hljs.registerLanguage('scss', scss);
  // }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['code'] || changes['language']) {
      this.highlightCode();
    }
  }

  private highlightCode() {
    if (!this.code) {
      this.highlightedCode = '';
      return;
    }

    // try {
    //   const result = hljs.highlight(this.code, {
    //     language: this.language,
    //     ignoreIllegals: true
    //   });
    //   this.highlightedCode = result.value;
    // } catch (e) {
    //   this.highlightedCode = this.escapeHtml(this.code);
    // }
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}