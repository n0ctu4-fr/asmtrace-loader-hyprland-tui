import { Component, Input, ChangeDetectionStrategy, ElementRef, ViewChild, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BootLine } from '../../models/terminal.models';
import { OwlBannerComponent } from '../owl-banner/owl-banner.component';

@Component({
  selector: 'app-terminal-body',
  standalone: true,
  imports: [CommonModule, OwlBannerComponent],
  templateUrl: './terminal-body.component.html',
  styleUrls: ['./terminal-body.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TerminalBodyComponent implements AfterViewInit, OnChanges {
  @Input() lines: BootLine[] = [];
  @ViewChild('scrollContainer', { static: false }) scrollContainer?: ElementRef<HTMLDivElement>;

  ngAfterViewInit(): void {
    this.scrollToBottom();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lines']) {
      // Scroll after view updates
      setTimeout(() => this.scrollToBottom(), 0);
    }
  }

  private scrollToBottom(): void {
    if (this.scrollContainer?.nativeElement) {
      const element = this.scrollContainer.nativeElement;
      element.scrollTop = element.scrollHeight;
    }
  }

  trackByIndex(index: number): number {
    return index;
  }

  getLineClass(className: string): string {
    const baseClass = 'whitespace-pre-wrap break-words mb-1';
    switch (className) {
      case 'muted': return `${baseClass} text-terminal-muted`;
      case 'ok': return `${baseClass} text-terminal-ok`;
      case 'warn': return `${baseClass} text-terminal-warn`;
      case 'err': return `${baseClass} text-terminal-err`;
      default: return `${baseClass} text-terminal-fg`;
    }
  }

  isOwlBanner(line: BootLine): boolean {
    return line.text === '~~OWL_BANNER~~';
  }
}
