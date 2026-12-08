import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'a[appNavLink]',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './nav-link.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.tabindex]': 'disabled() ? -1 : null',
  },
})
export class NavLinkComponent {
  readonly disabled = input(false, { transform: booleanAttribute });
}
