export interface BootLine {
  text: string;
  className: 'line' | 'muted' | 'ok' | 'warn' | 'err';
}

export interface BootStep {
  delay: number;
  lines: BootLine[];
}

export interface ProfileConfig {
  identity: string;
  status: string;
  objective: string;
  focus: string;
  availability: string;
  foundations: string;
  applied: string;
  enterRoute: string;
}

export interface WalletInfo {
  label: string;
  address: string;
}

export interface CommandResult {
  success: boolean;
  output?: string[];
  action?: 'navigate' | 'clear' | 'owl';
}
