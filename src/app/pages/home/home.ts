import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService, type TranslationKey } from '../../core/language.service';

type Tone = 'red' | 'gold' | 'teal';

interface Feature {
  readonly title: TranslationKey;
  readonly description: TranslationKey;
  readonly tone: Tone;
}

interface Step {
  readonly number: TranslationKey;
  readonly title: TranslationKey;
  readonly description: TranslationKey;
}

interface Chip {
  readonly id: string;
  readonly label: TranslationKey;
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly lang = inject(LanguageService);

  /** The design groups the occasion chips in two rows: three, then two. */
  protected readonly chipRows: readonly (readonly Chip[])[] = [
    [
      { id: 'wedding', label: 'planner.chip.wedding' },
      { id: 'engagement', label: 'planner.chip.engagement' },
      { id: 'newborn', label: 'planner.chip.newborn' },
    ],
    [
      { id: 'birthday', label: 'planner.chip.birthday' },
      { id: 'graduation', label: 'planner.chip.graduation' },
    ],
  ];

  protected readonly features: readonly Feature[] = [
    { title: 'features.f1.title', description: 'features.f1.desc', tone: 'red' },
    { title: 'features.f2.title', description: 'features.f2.desc', tone: 'gold' },
    { title: 'features.f3.title', description: 'features.f3.desc', tone: 'gold' },
    { title: 'features.f4.title', description: 'features.f4.desc', tone: 'teal' },
  ];

  protected readonly steps: readonly Step[] = [
    { number: 'steps.n1', title: 'steps.s1.title', description: 'steps.s1.desc' },
    { number: 'steps.n2', title: 'steps.s2.title', description: 'steps.s2.desc' },
    { number: 'steps.n3', title: 'steps.s3.title', description: 'steps.s3.desc' },
  ];

  protected readonly activeChip = signal('wedding');
  protected readonly guests = signal(200);
  protected readonly guestFill = computed(() => `${(this.guests() / 500) * 100}%`);

  /**
   * Demo rate per guest, in EGP. The only number to change: the card's estimate
   * is guests x this rate, so 200 guests reads 650,000 as in the design.
   */
  private readonly ratePerGuestEgp = 3_250;
  protected readonly estimate = computed(() =>
    this.lang.num(this.guests() * this.ratePerGuestEgp),
  );

  protected onGuests(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.guests.set(Number(input.value));
  }
}