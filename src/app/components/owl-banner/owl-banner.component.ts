import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalService } from '../../services/terminal.service';

@Component({
  selector: 'app-owl-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './owl-banner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OwlBannerComponent {
  readonly owlBanner: string;

  constructor(private readonly terminalService: TerminalService) {
    this.owlBanner = this.terminalService.getOwlBanner().join('\n');
  }
}
