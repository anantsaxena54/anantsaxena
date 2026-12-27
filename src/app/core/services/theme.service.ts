import { Injectable, signal } from '@angular/core';

export type PortfolioTheme = 'theme-1' | 'theme-2' | 'theme-3' | 'theme-4';
export type ColorMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly currentTheme = signal<PortfolioTheme>('theme-1');
  readonly colorMode = signal<ColorMode>('light');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('anant_color_mode') as ColorMode | null;
      const mode: ColorMode = saved === 'dark' ? 'dark' : 'light';
      this.setColorMode(mode);
    }
  }

  setTheme(theme: PortfolioTheme): void {
    this.currentTheme.set(theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
    }
  }

  setColorMode(mode: ColorMode): void {
    this.colorMode.set(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('anant_color_mode', mode);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-mode', mode);
      document.body.setAttribute('data-mode', mode);
    }
  }

  toggleColorMode(): void {
    this.setColorMode(this.colorMode() === 'light' ? 'dark' : 'light');
  }
}
