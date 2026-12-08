import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService, type TranslationKey } from '../../core/language.service';
import { ThemeService } from '../../core/theme.service';

interface NavLink {
  readonly key: TranslationKey;
  readonly active: boolean;
}

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  protected readonly lang = inject(LanguageService);
  protected readonly theme = inject(ThemeService);

  protected readonly links: readonly NavLink[] = [
    { key: 'nav.home', active: true },
    { key: 'nav.features', active: false },
    { key: 'nav.howItWorks', active: false },
  ];
}
