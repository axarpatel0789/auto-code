import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AiAssistantComponent } from './components/ai-assistant.component/ai-assistant.component';
import { ErrorAiPanelComponent } from './components/error-ai-panel.component/error-ai-panel.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AiAssistantComponent, ErrorAiPanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   title = 'Angular AI Assistant';
  
  showAiAssistant = false;
  showErrorPanel = false;

  toggleAiAssistant() {
    this.showAiAssistant = !this.showAiAssistant;
  }

  toggleErrorPanel() {
    this.showErrorPanel = !this.showErrorPanel;
  }
}
