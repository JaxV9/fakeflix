import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'a[appSeeAllLink]',
  standalone: true,
  imports: [IconComponent],
  template: `Voir plus <app-icon name="chevron-right" [size]="18" />`,
  styleUrl: './see-all-link.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeeAllLinkComponent {}
