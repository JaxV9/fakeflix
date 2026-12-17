import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { MovieSummary } from '../../../models/movie';
import { ButtonComponent } from '../button/button.component';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IconComponent } from '../icon/icon.component';

const ROTATION_INTERVAL_MS = 5000;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ButtonComponent, IconButtonComponent, IconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The rotation also waits while the pointer or the keyboard focus is on the hero
  host: {
    '(pointerenter)': 'onPointerEnter($event)',
    '(pointerleave)': 'hovered.set(false)',
    '(focusin)': 'onFocusIn($event)',
    '(focusout)': 'focused.set(false)',
  },
})
export class HeroComponent {
  readonly movies = input.required<MovieSummary[]>();

  readonly playClick = output<MovieSummary>();
  readonly infoClick = output<MovieSummary>();

  // Users who ask for reduced motion start paused
  protected readonly paused = signal(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);

  private readonly tick = signal(0);
  protected readonly activeIndex = computed(() => this.tick() % Math.max(this.movies().length, 1));

  constructor() {
    // The modulo above makes the rotation loop and survive changes of the movies list
    interval(ROTATION_INTERVAL_MS).pipe(takeUntilDestroyed()).subscribe(() => {
      if (this.paused() || this.hovered() || this.focused()) return;
      this.tick.update((n) => n + 1);
    });
  }

  protected show(index: number): void {
    this.tick.set(index);
  }

  protected onPointerEnter(event: PointerEvent): void {
    // A tap on a touch screen must not pause the rotation for good
    if (event.pointerType === 'mouse') this.hovered.set(true);
  }

  protected onFocusIn(event: FocusEvent): void {
    this.focused.set((event.target as Element).matches(':focus-visible'));
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }

  protected rating(voteAverage: number): string {
    return voteAverage.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
}
