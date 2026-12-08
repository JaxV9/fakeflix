import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent, IconName } from '../icon/icon.component';

export type IconButtonVariant = 'filled' | 'ghost' | 'accent';

@Component({
  selector: 'button[appIconButton], a[appIconButton]',
  standalone: true,
  imports: [IconComponent],
  template: `<app-icon [name]="icon()" [size]="size() === 'sm' ? 16 : 22" />`,
  styleUrl: './icon-button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
})
export class IconButtonComponent {
  readonly icon = input.required<IconName>();
  readonly variant = input<IconButtonVariant>('filled');
  readonly size = input<'md' | 'sm'>('md');
}
