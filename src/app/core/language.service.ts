import { Injectable, computed, effect, signal } from '@angular/core';
import { ar, type TranslationKey } from '../i18n/ar';
import { en } from '../i18n/en';

export type Language = 'ar' | 'en';
export type { TranslationKey };

const DICTIONARIES: Record<Language, Record<TranslationKey, string>> = { ar, en };
const STORAGE_KEY = 'farahna.lang';
const DEFAULT_LANGUAGE: Language = 'ar';

/**
 * Owns the active language. Writes lang + dir on <html>, persists the choice
 * in localStorage and falls back to Arabic on first visit.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly current = signal<Language>(this.readStoredLanguage());

  readonly language = this.current.asReadonly();
  readonly isRtl = computed(() => this.current() === 'ar');
  readonly dir = computed(() => (this.isRtl() ? 'rtl' : 'ltr'));
  readonly locale = computed(() => (this.isRtl() ? 'ar-EG' : 'en-US'));

  private readonly dictionary = computed(() => DICTIONARIES[this.current()]);

  constructor() {
    effect(() => {
      const language = this.current();
      const root = document.documentElement;
      root.setAttribute('lang', language);
      root.setAttribute('dir', this.dir());
      localStorage.setItem(STORAGE_KEY, language);
    });
  }

  t(key: TranslationKey): string {
    return this.dictionary()[key];
  }

  /** Localised number: ٢٠٠ in Arabic, 200 in English. */
  num(value: number): string {
    return new Intl.NumberFormat(this.locale()).format(value);
  }

  set(language: Language): void {
    this.current.set(language);
  }

  toggle(): void {
    this.current.update((language) => (language === 'ar' ? 'en' : 'ar'));
  }

  private readStoredLanguage(): Language {
    const stored = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY);
    return stored === 'ar' || stored === 'en' ? stored : DEFAULT_LANGUAGE;
  }
}