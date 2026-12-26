import { Injectable, signal } from '@angular/core';

export type PortfolioTheme = 'theme-1' | 'theme-2' | 'theme-3' | 'theme-4';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly currentTheme = signal<PortfolioTheme>('theme-1');

  setTheme(theme: PortfolioTheme): void {
    this.currentTheme.set(theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
    }
  }
}
