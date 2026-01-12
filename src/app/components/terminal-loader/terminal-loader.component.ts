import { Component, ChangeDetectionStrategy, OnInit, OnDestroy, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { TerminalService } from '../../services/terminal.service';
import { TerminalHeaderComponent } from '../terminal-header/terminal-header.component';
import { TerminalBodyComponent } from '../terminal-body/terminal-body.component';
import { TerminalInputComponent } from '../terminal-input/terminal-input.component';
import { BootLine } from '../../models/terminal.models';

@Component({
  selector: 'app-terminal-loader',
  standalone: true,
  imports: [CommonModule, TerminalHeaderComponent, TerminalBodyComponent, TerminalInputComponent],
  templateUrl: './terminal-loader.component.html',
  styleUrls: ['./terminal-loader.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TerminalLoaderComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  
  readonly outputLines$ = this.terminalService.outputLines$;
  readonly isBooting$ = this.terminalService.isBooting$;
  readonly terminalVisible = signal(false);

  constructor(
    private readonly terminalService: TerminalService,
    private readonly router: Router
  ) {}

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !this.terminalService.isBooting && document.activeElement?.tagName !== 'INPUT') {
      this.onEnterPressed();
    }
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.terminalVisible.set(true);
    }, 100);

    setTimeout(() => {
      this.runBootSequence();
    }, 800);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private async runBootSequence(): Promise<void> {
    this.terminalService.clearOutput();
    this.terminalService.addOutputLines([
      { text: 'ASMTRACE (terminal loader)', className: 'line' },
      { text: 'type: help', className: 'muted' },
      { text: '', className: 'line' }
    ]);

    const bootSteps = this.terminalService.getBootSequence();

    for (const step of bootSteps) {
      await this.delay(step.delay);
      this.terminalService.addOutputLines(step.lines);
    }

    await this.delay(300);

    // Type the command character by character
    await this.typeCommand('lost-georgian@asmtrace:~$ ', 'sudo asmtrace --owl');

    await this.delay(400);

    // Execute the command
    this.terminalService.addOutputLines([
      { text: '[sudo] initializing asmtrace.dev ...', className: 'muted' },
      { text: '[OK]   elevated context granted', className: 'ok' },
      { text: '[LOAD] signature module: owl', className: 'muted' },
      { text: '', className: 'line' },
      { text: '~~OWL_BANNER~~', className: 'line' },
      { text: '', className: 'line' },
      { text: '[OK]   signature displayed', className: 'ok' },
      { text: '[OK]   asmtrace session complete', className: 'ok' },
      { text: '', className: 'line' },
      { text: 'ready. type: help  |  enter  |  readme  |  wallet', className: 'line' },
      { text: '', className: 'line' }
    ]);

    this.terminalService.isBooting = false;
  }

  private async typeCommand(prompt: string, command: string): Promise<void> {
    // Add the prompt with empty command first
    this.terminalService.addOutputLine({ text: prompt, className: 'line' });
    
    // Type each character with delay
    for (let i = 0; i <= command.length; i++) {
      const partialCommand = command.substring(0, i);
      const fullText = prompt + partialCommand;
      
      // Update the last line
      const currentLines = this.terminalService.getOutputLines();
      const updatedLines = [...currentLines.slice(0, -1), { text: fullText, className: 'line' as const }];
      this.terminalService.clearOutput();
      this.terminalService.addOutputLines(updatedLines);
      
      // Typing speed: 60-100ms per character (realistic typing)
      await this.delay(60 + Math.random() * 40);
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  onCommandExecuted(command: string): void {
    const prompt = 'lost-georgian@asmtrace:~$';
    this.terminalService.addOutputLine({ text: `${prompt} ${command}`, className: 'line' });

    const result = this.terminalService.executeCommand(command);

    if (result.action === 'clear') {
      this.terminalService.clearOutput();
      return;
    }

    if (result.action === 'owl' && result.output) {
      const processedOutput: BootLine[] = result.output.map(line => {
        if (line === '~~OWL_BANNER~~') {
          return { text: line, className: 'line' as const };
        }
        if (line.startsWith('[OK]')) return { text: line, className: 'ok' as const };
        if (line.startsWith('[LOAD]') || line.startsWith('[sudo]')) return { text: line, className: 'muted' as const };
        return { text: line, className: 'line' as const };
      });
      this.terminalService.addOutputLines(processedOutput);
      return;
    }

    if (result.action === 'navigate') {
      if (result.output) {
        result.output.forEach(line => {
          const className = line === 'handoff' ? 'ok' : 
                          line.startsWith('opening:') ? 'muted' : 
                          line.includes('navigating') ? 'line' : 'line';
          this.terminalService.addOutputLine({ text: line, className: className as any });
        });
      }
      setTimeout(() => {
        this.router.navigate([this.terminalService.getEnterRoute()]);
      }, 800);
      return;
    }

    if (result.output) {
      result.output.forEach(line => {
        let className: 'line' | 'muted' | 'ok' | 'warn' | 'err' = 'line';
        
        if (line.includes('command not found')) className = 'err';
        else if (line.includes('type "help"')) className = 'line';
        else if (line.includes('verify addresses')) className = 'warn';
        
        this.terminalService.addOutputLine({ text: line, className });
      });
    }
  }

  onEnterPressed(): void {
    this.router.navigate([this.terminalService.getEnterRoute()]);
  }

  onSkipPressed(): void {
    this.router.navigate([this.terminalService.getEnterRoute()]);
  }
}
