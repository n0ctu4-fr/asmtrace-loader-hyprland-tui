import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BootStep, ProfileConfig, BootLine, CommandResult, WalletInfo } from '../models/terminal.models';

@Injectable({
  providedIn: 'root'
})
export class TerminalService {
  private readonly profile: ProfileConfig = {
    identity: 'lost-georgian@asmtrace.dev',
    status: 'refugee (France)',
    objective: 'software engineering internship',
    focus: 'systems • interfaces • traceability',
    availability: 'learning-focused • hands-on • full commitment',
    foundations: 'C / Python / Assembly',
    applied: 'UI systems / Full-Stack / Blender',
    enterRoute: '/feed'
  };

  private readonly wallets: WalletInfo[] = [
    { label: 'USDT (TRC20)', address: 'TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX' },
    { label: 'BTC', address: 'bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' }
  ];

  // Reactive state with RxJS
  private readonly bootingSubject = new BehaviorSubject<boolean>(true);
  public readonly isBooting$: Observable<boolean> = this.bootingSubject.asObservable();

  private readonly commandHistorySubject = new BehaviorSubject<string[]>([]);
  public readonly commandHistory$: Observable<string[]> = this.commandHistorySubject.asObservable();

  private readonly outputLinesSubject = new BehaviorSubject<BootLine[]>([]);
  public readonly outputLines$: Observable<BootLine[]> = this.outputLinesSubject.asObservable();

  get isBooting(): boolean {
    return this.bootingSubject.value;
  }

  set isBooting(value: boolean) {
    this.bootingSubject.next(value);
  }

  getCommandHistory(): string[] {
    return this.commandHistorySubject.value;
  }

  getOutputLines(): BootLine[] {
    return this.outputLinesSubject.value;
  }

  addOutputLine(line: BootLine): void {
    const currentLines = this.outputLinesSubject.value;
    this.outputLinesSubject.next([...currentLines, line]);
  }

  addOutputLines(lines: BootLine[]): void {
    const currentLines = this.outputLinesSubject.value;
    this.outputLinesSubject.next([...currentLines, ...lines]);
  }

  clearOutput(): void {
    this.outputLinesSubject.next([]);
  }

  getBootSequence(): BootStep[] {
    // Slower, more deliberate timing for noctua feel
    return [
      { delay: 150, lines: [{ text: '[BOOT]   asmtrace loader start', className: 'muted' }] },
      { delay: 200, lines: [{ text: `[INFO]   identity        : ${this.profile.identity}`, className: 'muted' }] },
      { delay: 180, lines: [{ text: `[INFO]   status          : ${this.profile.status}`, className: 'muted' }] },
      { delay: 180, lines: [{ text: `[INFO]   objective       : ${this.profile.objective}`, className: 'muted' }] },
      { delay: 140, lines: [{ text: '', className: 'line' }] },

      { delay: 180, lines: [{ text: `[INFO]   focus           : ${this.profile.focus}`, className: 'muted' }] },
      { delay: 180, lines: [{ text: `[INFO]   availability    : ${this.profile.availability}`, className: 'muted' }] },
      { delay: 140, lines: [{ text: '', className: 'line' }] },

      { delay: 200, lines: [{ text: `[LOAD]   foundations     : ${this.profile.foundations}`, className: 'muted' }] },
      { delay: 200, lines: [{ text: `[LOAD]   applied         : ${this.profile.applied}`, className: 'muted' }] },
      { delay: 220, lines: [{ text: '[OK]     proof-of-work   : verified', className: 'ok' }] },

      { delay: 160, lines: [{ text: '', className: 'line' }] },
      { delay: 190, lines: [{ text: '[TRACE]  principle       : function first, aesthetics justified', className: 'muted' }] },
      { delay: 190, lines: [{ text: '[TRACE]  engineering     : clarity over cleverness', className: 'muted' }] },
      { delay: 190, lines: [{ text: '[TRACE]  operating mode  : build → analyze → iterate', className: 'muted' }] },

      { delay: 160, lines: [{ text: '', className: 'line' }] },
      { delay: 220, lines: [{ text: '[OK]     terminal        : interactive', className: 'ok' }] },
      { delay: 220, lines: [{ text: '[HINT]   type "help"     : command list', className: 'warn' }] },
    ];
  }

  getOwlBanner(): string[] {
    return [
      ' asmtrace.dev  ::  owl module',
      ' ────────────────────────────',
      '      {o,o}',
      '     /)  )',
      '      "  "',
      '',
      '  no map • full trace',
      '  seeking internship (FR)',
      ' ────────────────────────────',
      ' hint: help | readme | enter'
    ];
  }

  executeCommand(command: string): CommandResult {
    const trimmed = command.trim().toLowerCase();
    
    if (!trimmed) {
      return { success: false };
    }

    if (trimmed === 'sudo asmtrace --owl' || trimmed === 'asmtrace --owl') {
      return { 
        success: true, 
        action: 'owl',
        output: [
          '[sudo] initializing asmtrace.dev ...',
          '[OK]   elevated context granted',
          '[LOAD] signature module: owl',
          '',
          '~~OWL_BANNER~~',
          '',
          '[OK]   signature displayed',
          '[OK]   asmtrace session complete'
        ]
      };
    }

    const baseCommand = trimmed.split(/\s+/)[0];

    switch (baseCommand) {
      case 'help':
        return this.cmdHelp();
      case 'readme':
        return this.cmdReadme();
      case 'cv':
        return this.cmdCV();
      case 'projects':
        return this.cmdProjects();
      case 'wallet':
        return this.cmdWallet();
      case 'help-me':
        return this.cmdHelpMe();
      case 'enter':
      case 'feed':
        return { success: true, action: 'navigate', output: ['handoff', '', `opening: ${this.profile.enterRoute}`, '(navigating to feed...)'] };
      case 'clear':
        return { success: true, action: 'clear' };
      case 'exit':
        return this.cmdExit();
      default:
        return { 
          success: false, 
          output: [
            `asmtrace: command not found: ${baseCommand}`,
            'type "help" to list commands'
          ]
        };
    }
  }

  private cmdHelp(): CommandResult {
    return {
      success: true,
      output: [
        'ASMTRACE loader — commands:',
        '',
        '  help               show this help',
        '  readme             short intro',
        '  enter              open feed route',
        '  feed               same as enter',
        '  cv                 internship snapshot',
        '  projects           project structure hint',
        '  wallet             support info (optional)',
        '  help-me            ways to help (share / feedback)',
        '  clear              clear the screen',
        '  exit               show exit hint',
        '',
        'tool-style:',
        '  sudo asmtrace --owl   print owl banner',
      ]
    };
  }

  private cmdReadme(): CommandResult {
    return {
      success: true,
      output: [
        'README',
        '',
        'This loader is the front door for asmtrace.dev.',
        'It communicates capability fast: proof-of-work + engineering taste.',
        '',
        'Next step: `enter` to open the feed (projects + logs + case studies).'
      ]
    };
  }

  private cmdCV(): CommandResult {
    return {
      success: true,
      output: [
        'CV (snapshot)',
        '',
        `identity  : ${this.profile.identity}`,
        `status    : ${this.profile.status}`,
        `objective : ${this.profile.objective}`,
        '',
        `focus     : ${this.profile.focus}`,
        `mode      : ${this.profile.availability}`,
        '',
        'strengths : UI systems • iteration • documentation • shipping',
      ]
    };
  }

  private cmdProjects(): CommandResult {
    return {
      success: true,
      output: [
        'PROJECTS',
        '',
        'Recommended structure:',
        '  - 3–4 pinned proof-of-work projects',
        '  - each project: problem → constraints → solution → results',
        '  - feed shows 1 screenshot + short log; project page has full detail',
      ]
    };
  }

  private cmdWallet(): CommandResult {
    const output = [
      'Support / Donations (optional)',
      '',
      'If someone wants to support: verify addresses carefully.',
      '',
    ];
    
    this.wallets.forEach(w => output.push(`- ${w.label}: ${w.address}`));
    
    return { success: true, output };
  }

  private cmdHelpMe(): CommandResult {
    return {
      success: true,
      output: [
        'help-me',
        '',
        'If you\'re a recruiter:',
        '  - check pinned proof-of-work',
        '  - read one case study (tradeoffs + reasoning)',
        '  - send a small task — I\'ll ship a clean solution',
        '',
        'If you\'re a supporter:',
        '  - sharing the portfolio link helps',
        '  - feedback is welcome',
        '  - (optional) `wallet` shows support info',
      ]
    };
  }

  private cmdExit(): CommandResult {
    return {
      success: true,
      output: [
        'exit',
        '',
        'This is a loader demo. In production, it would hand off to the feed UI.',
        'Use `enter` to continue.',
      ]
    };
  }

  addToHistory(command: string): void {
    if (command.trim()) {
      const currentHistory = this.commandHistorySubject.value;
      this.commandHistorySubject.next([...currentHistory, command]);
    }
  }

  getEnterRoute(): string {
    return this.profile.enterRoute;
  }
}
