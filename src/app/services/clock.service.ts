import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClockService implements OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private readonly timeSubject = new BehaviorSubject<string>(this.formatTime());
  
  public readonly currentTime$: Observable<string> = this.timeSubject.asObservable();

  constructor() {
    this.startClock();
  }

  private startClock(): void {
    interval(1000)
      .pipe(
        map(() => this.formatTime()),
        takeUntil(this.destroy$)
      )
      .subscribe(time => this.timeSubject.next(time));
  }

  private formatTime(): string {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
