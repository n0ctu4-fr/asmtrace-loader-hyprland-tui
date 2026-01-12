import { Component, Output, EventEmitter, ChangeDetectionStrategy, Input, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { TerminalService } from '../../services/terminal.service';

@Component({
  selector: 'app-terminal-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './terminal-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TerminalInputComponent implements AfterViewInit, OnDestroy {
  @Input() disabled = false;
  @Output() commandExecuted = new EventEmitter<string>();
  
  @ViewChild('inputElement') inputElement?: ElementRef<HTMLInputElement>;

  private readonly destroy$ = new Subject<void>();
  command = '';
  private historyIndex = -1;
  private commandHistory: string[] = [];

  constructor(private readonly terminalService: TerminalService) {
    // Subscribe to command history
    this.terminalService.commandHistory$
      .pipe(takeUntil(this.destroy$))
      .subscribe(history => {
        this.commandHistory = history;
        this.historyIndex = history.length;
      });
  }

  ngAfterViewInit(): void {
    this.focusInput();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      const cmd = this.command.trim();
      if (cmd) {
        this.terminalService.addToHistory(cmd);
        this.commandExecuted.emit(cmd);
        this.command = '';
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      if (this.commandHistory.length === 0) return;
      event.preventDefault();
      this.historyIndex = Math.max(0, this.historyIndex - 1);
      this.command = this.commandHistory[this.historyIndex] || '';
      this.moveCursorToEnd();
      return;
    }

    if (event.key === 'ArrowDown') {
      if (this.commandHistory.length === 0) return;
      event.preventDefault();
      this.historyIndex = Math.min(this.commandHistory.length, this.historyIndex + 1);
      this.command = this.commandHistory[this.historyIndex] || '';
      this.moveCursorToEnd();
      return;
    }
  }

  private focusInput(): void {
    setTimeout(() => {
      if (this.inputElement && !this.disabled) {
        this.inputElement.nativeElement.focus();
      }
    }, 100);
  }

  private moveCursorToEnd(): void {
    setTimeout(() => {
      if (this.inputElement) {
        const input = this.inputElement.nativeElement;
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }, 0);
  }

  onContainerClick(): void {
    this.focusInput();
  }
}
