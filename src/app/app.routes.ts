import { Routes } from '@angular/router';
import { TerminalLoaderComponent } from './components/terminal-loader/terminal-loader.component';
import { FeedComponent } from './components/feed/feed.component';

export const routes: Routes = [
  {
    path: '',
    component: TerminalLoaderComponent,
    title: 'ASMTRACE — Terminal Loader'
  },
  {
    path: 'feed',
    component: FeedComponent,
    title: 'ASMTRACE — Feed'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
