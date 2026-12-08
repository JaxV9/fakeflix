import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-poster-card',
  standalone: true,
  imports: [IconButtonComponent, IconComponent],
  templateUrl: './poster-card.component.html',
  styleUrl: './poster-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Focusable so keyboard and touch users can reveal the actions without hover
  host: { tabindex: '0', role: 'group', '[attr.aria-label]': 'title()' },
})
export class PosterCardComponent {
  readonly title = input.required<string>();
  readonly posterUrl = input<string | null>(null);
  readonly rating = input<number | null>(null);
  readonly year = input<number | string | null>(null);
  readonly genre = input<string | null>(null);

  readonly playClick = output<void>();
  readonly addClick = output<void>();
  readonly infoClick = output<void>();

  protected readonly formattedRating = computed(() =>
    this.rating()?.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  );
  protected readonly details = computed(() =>
    [this.year(), this.genre()].filter(Boolean).join(' · '),
  );
}
