import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-episode-row',
  standalone: true,
  templateUrl: './episode-row.component.html',
  styleUrl: './episode-row.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EpisodeRowComponent {
  readonly number = input.required<number>();
  readonly title = input.required<string>();
  readonly overview = input('');
  readonly duration = input('');
  readonly thumbnailUrl = input<string | null>(null);
}
