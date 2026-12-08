import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    'aria-label': 'Fakeflix',
    '[class.is-mark]': "variant() === 'mark'",
    '[class.is-small]': "size() === 'sm'",
  },
})
export class LogoComponent {
  readonly variant = input<'wordmark' | 'mark'>('wordmark');
  readonly size = input<'md' | 'sm'>('md');
}
