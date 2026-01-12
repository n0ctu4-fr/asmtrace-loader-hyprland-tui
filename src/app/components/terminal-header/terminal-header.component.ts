import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClockService } from '../../services/clock.service';

@Component({
  selector: 'app-terminal-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terminal-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TerminalHeaderComponent {
  readonly currentTime$ = this.clockService.currentTime$;

  constructor(private readonly clockService: ClockService) {}
}
