import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../logo/logo.component';
import { NavLinkComponent } from '../nav-link/nav-link.component';
import { ProfileAvatarComponent } from '../profile-avatar/profile-avatar.component';
import { NAV_ITEMS, NavItem } from './nav-items';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    IconButtonComponent,
    IconComponent,
    LogoComponent,
    NavLinkComponent,
    ProfileAvatarComponent,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  readonly items = input<readonly NavItem[]>(NAV_ITEMS);
  readonly profileName = input('Profil');

  readonly searchChange = output<string>();
  /** Mobile only: there is no search field to emit searchChange */
  readonly searchClick = output<void>();
  readonly profileClick = output<void>();

  protected onSearch(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }
}
