import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { MovieSummary } from '../../../models/movie';
import { ButtonComponent } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';

const ROTATION_INTERVAL_MS = 5000;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ButtonComponent, IconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  readonly movies = input.required<MovieSummary[]>();

  readonly playClick = output<MovieSummary>();
  readonly infoClick = output<MovieSummary>();

  private readonly tick = signal(0);
  protected readonly activeIndex = computed(() => this.tick() % Math.max(this.movies().length, 1));

  constructor() {
    // The modulo above makes the rotation loop and survive changes of the movies list
    interval(ROTATION_INTERVAL_MS).pipe(takeUntilDestroyed()).subscribe(() => this.tick.update((n) => n + 1));
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }

  protected rating(voteAverage: number): string {
    return voteAverage.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
}
