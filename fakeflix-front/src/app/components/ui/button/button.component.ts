import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent, IconName } from '../icon/icon.component';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'button[appButton], a[appButton]',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (icon(); as name) {
      <app-icon [name]="name" [size]="18" />
    }
    <ng-content />
  `,
  styleUrl: './button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-variant]': 'variant()' },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly icon = input<IconName>();
}
