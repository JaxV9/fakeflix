import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'button[appChip]',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './chip.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    type: 'button',
    '[attr.aria-pressed]': 'selected()',
  },
})
export class ChipComponent {
  readonly selected = input(false, { transform: booleanAttribute });
}
