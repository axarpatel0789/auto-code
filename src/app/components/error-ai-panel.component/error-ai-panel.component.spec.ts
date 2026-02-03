import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorAiPanelComponent } from './error-ai-panel.component';

describe('ErrorAiPanelComponent', () => {
  let component: ErrorAiPanelComponent;
  let fixture: ComponentFixture<ErrorAiPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorAiPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErrorAiPanelComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
