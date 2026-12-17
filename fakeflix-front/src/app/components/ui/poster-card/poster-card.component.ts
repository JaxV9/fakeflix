import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-poster-card',
  standalone: true,
  imports: [RouterLink, IconButtonComponent, IconComponent],
  templateUrl: './poster-card.component.html',
  styleUrl: './poster-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-size]': 'size()' },
})
export class PosterCardComponent {
  readonly title = input.required<string>();
  readonly posterUrl = input<string | null>(null);
  readonly rating = input<number | null>(null);
  readonly year = input<number | string | null>(null);
  readonly genre = input<string | null>(null);
  // Target of the card; without it the card is not clickable
  readonly link = input<string | null>(null);
  readonly size = input<'md' | 'lg'>('md');

  readonly playClick = output<void>();
  readonly addClick = output<void>();

  protected readonly formattedRating = computed(() =>
    this.rating()?.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  );
  protected readonly details = computed(() =>
    [this.year(), this.genre()].filter(Boolean).join(' '),
  );
}
