import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IconComponent } from '../icon/icon.component';

const GENRE_COLOR_COUNT = 7;

@Component({
  selector: 'app-poster-card',
  standalone: true,
  imports: [IconButtonComponent, IconComponent],
  templateUrl: './poster-card.component.html',
  styleUrl: './poster-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Focusable so keyboard and touch users can reveal the actions without hover
  host: {
    tabindex: '0',
    role: 'group',
    '[attr.aria-label]': 'title()',
    '[attr.data-genre-color]': 'genreColor()',
  },
})
export class PosterCardComponent {
  readonly title = input.required<string>();
  readonly posterUrl = input<string | null>(null);
  readonly rating = input<number | null>(null);
  readonly year = input<number | string | null>(null);
  readonly genre = input<string | null>(null);
  readonly isMovie = input<boolean>(true);
  readonly colorIndex = input<number>(0);

  readonly playClick = output<void>();
  readonly addClick = output<void>();
  readonly infoClick = output<void>();

  // Cycles through the genre gradients declared in colors.css; movie cards keep the default one
  protected readonly genreColor = computed(() =>
    this.isMovie() ? null : (this.colorIndex() % GENRE_COLOR_COUNT) + 1,
  );
  protected readonly formattedRating = computed(() =>
    this.rating()?.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  );
  protected readonly details = computed(() =>
    [this.year(), this.genre()].filter(Boolean).join(' · '),
  );
}
