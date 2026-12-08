import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName =
  | 'play' | 'pause' | 'plus' | 'check' | 'search' | 'info'
  | 'chevron-right' | 'chevron-left' | 'chevron-down' | 'arrow-left' | 'x'
  | 'volume' | 'fullscreen' | 'subtitles' | 'quality' | 'skip-next'
  | 'star' | 'user' | 'trash' | 'home' | 'film' | 'bookmark';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: '',
  styleUrl: './icon.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[style.mask-image]': 'maskImage()',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(24);

  protected readonly maskImage = computed(() => `url("icons/${this.name()}.svg")`);
}
