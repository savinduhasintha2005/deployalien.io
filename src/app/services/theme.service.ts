import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storageKey = 'ai-infra-theme';
  readonly isDark = signal<boolean>(this.readInitialTheme());

  constructor() {
    this.applyTheme(this.isDark());
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem(this.storageKey, next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private readInitialTheme(): boolean {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return true;
    }
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return (
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches
      );
    } catch {
      return false;
    }
  }

  private applyTheme(dark: boolean): void {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', dark);
  }
}
