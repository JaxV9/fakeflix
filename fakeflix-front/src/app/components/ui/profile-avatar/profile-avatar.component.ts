import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'button[appProfileAvatar], a[appProfileAvatar]',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './profile-avatar.component.html',
  styleUrl: './profile-avatar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-size]': 'size()' },
})
export class ProfileAvatarComponent {
  readonly name = input.required<string>();
  readonly imageUrl = input<string | null>(null);
  readonly size = input<'lg' | 'sm'>('lg');
}
