import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { CheckboxComponent } from '../../components/ui/checkbox/checkbox.component';
import { ChipComponent } from '../../components/ui/chip/chip.component';
import { EpisodeRowComponent } from '../../components/ui/episode-row/episode-row.component';
import { IconButtonComponent } from '../../components/ui/icon-button/icon-button.component';
import { IconComponent, IconName } from '../../components/ui/icon/icon.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { LogoComponent } from '../../components/ui/logo/logo.component';
import { NavLinkComponent } from '../../components/ui/nav-link/nav-link.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { ProfileAvatarComponent } from '../../components/ui/profile-avatar/profile-avatar.component';
import { SelectComponent, SelectOption } from '../../components/ui/select/select.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { TabBarComponent } from '../../components/ui/tab-bar/tab-bar.component';
import { ThumbCardComponent } from '../../components/ui/thumb-card/thumb-card.component';
import { ToggleComponent } from '../../components/ui/toggle/toggle.component';
import componentDocs from './component-docs.json';

@Component({
  selector: 'app-doc',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    CheckboxComponent,
    ChipComponent,
    EpisodeRowComponent,
    IconButtonComponent,
    IconComponent,
    InputComponent,
    LogoComponent,
    NavLinkComponent,
    NavbarComponent,
    PosterCardComponent,
    ProfileAvatarComponent,
    SelectComponent,
    SkeletonComponent,
    TabBarComponent,
    ThumbCardComponent,
    ToggleComponent,
  ],
  templateUrl: './doc.component.html',
  styleUrl: './doc.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocComponent {
  protected readonly docs = componentDocs;

  protected readonly icons: readonly IconName[] = [
    'play', 'pause', 'plus', 'check', 'search', 'info',
    'chevron-right', 'chevron-left', 'chevron-down', 'arrow-left', 'x',
    'volume', 'fullscreen', 'subtitles', 'quality', 'skip-next',
    'star', 'user', 'trash', 'home', 'film', 'bookmark',
  ];

  protected readonly genres: readonly string[] = ['Action', 'Comédie', 'Drame'];
  protected readonly selectedGenre = signal('Action');
  protected readonly genreOptions: readonly SelectOption[] = this.genres.map((genre) => ({
    value: genre,
    label: genre,
  }));

  protected readonly email = new FormControl('');
  protected readonly genre = new FormControl('');
  protected readonly remember = new FormControl(true);
  protected readonly autoplay = new FormControl(true);
}
