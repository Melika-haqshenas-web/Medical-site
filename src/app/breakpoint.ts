import { Injectable, signal, computed, Signal, afterNextRender } from '@angular/core';

type BreakpointName = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

const breakpoints: Record<BreakpointName, number> = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1440,
  xxl: 2560
};

@Injectable({
  providedIn: 'root'
})
export class BreakpointService {

  private width = signal<number>(this.getWidth());

  constructor() {
    this.listenResize();

    if (typeof window !== 'undefined') {
      afterNextRender(() => {
        this.width.set(this.getWidth());
      });
    }
  }

  private getWidth(): number {
    if (typeof window === 'undefined') return 0;
    return document.documentElement.clientWidth;
  }

  private listenResize() {
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', () => {
      this.width.set(this.getWidth());
    });
  }

  current = computed(() => {
    const w = this.width();
    let current: BreakpointName = 'xs';
    for (const key of Object.keys(breakpoints) as BreakpointName[]) {
      if (w >= breakpoints[key]) { current = key; }
    }
    return current;
  });

  private upCache = new Map<BreakpointName, Signal<boolean>>();

  up(bp: BreakpointName): Signal<boolean> {
    if (!this.upCache.has(bp)) {
      this.upCache.set(bp, computed(() => this.width() >= breakpoints[bp]));
    }
    return this.upCache.get(bp)!;
  }

  private downCache = new Map<BreakpointName, Signal<boolean>>();

  down(bp: BreakpointName): Signal<boolean> {
    if (!this.downCache.has(bp)) {
      this.downCache.set(bp, computed(() => {
        const keys = Object.keys(breakpoints) as BreakpointName[];
        const index = keys.indexOf(bp);
        if (index === keys.length - 1) return true;
        const next = keys[index + 1];
        return this.width() < breakpoints[next];
      }));
    }
    return this.downCache.get(bp)!;
  }

  only(bp: BreakpointName): Signal<boolean> {
    return computed(() => this.up(bp)() && this.down(bp)());
  }

  between(min: BreakpointName, max: BreakpointName): Signal<boolean> {
    return computed(() => {
      const keys = Object.keys(breakpoints) as BreakpointName[];
      const maxIndex = keys.indexOf(max);
      if (maxIndex === keys.length - 1) return this.width() >= breakpoints[min];
      const next = keys[maxIndex + 1];
      return this.width() >= breakpoints[min] && this.width() < breakpoints[next];
    });
  }

  matches(query: string): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  }
}
