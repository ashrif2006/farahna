import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'farahna.theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Owns the active colour mode. Sets data-bs-theme on <html> so Bootstrap 5.3
 * and our own tokens switch together, persists the choice in localStorage and
 * starts from the system preference when nothing is stored yet.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly current = signal<Theme>(this.readStoredTheme());

  readonly theme = this.current.asReadonly();

  constructor() {
    effect(() => {
      const theme = this.current();
      document.documentElement.setAttribute('data-bs-theme', theme);
      localStorage.setItem(STORAGE_KEY, theme);
    });
  }

  set(theme: Theme): void {
    this.current.set(theme);
  }

  toggle(): void {
    this.current.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
  }

  private readStoredTheme(): Theme {
    const stored = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    const prefersDark =
      typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches === true;
    return prefersDark ? 'dark' : 'light';
  }
}