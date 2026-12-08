import { ChangeDetectionStrategy, Component, computed, input, numberAttribute } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'button[appThumbCard]',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './thumb-card.component.html',
  styleUrl: './thumb-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { type: 'button' },
})
export class ThumbCardComponent {
  readonly title = input.required<string>();
  readonly imageUrl = input<string | null>(null);
  readonly progress = input(0, { transform: numberAttribute });

  protected readonly clampedProgress = computed(() =>
    Math.round(Math.min(100, Math.max(0, this.progress() || 0))),
  );
}
