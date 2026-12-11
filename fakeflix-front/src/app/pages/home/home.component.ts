import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { HeroComponent } from '../../components/ui/hero/hero.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, NavbarComponent, PosterCardComponent, SkeletonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private moviesService = inject(MoviesService);

  protected readonly trending = this.moviesService.trending;
  protected readonly loading = this.moviesService.loading;
  protected readonly error = this.moviesService.error;

  protected readonly heroMovies = computed(() => this.trending().slice(0, 3));
  protected readonly isLoading = computed(() => this.loading() || (!this.trending().length && !this.error()));

  protected readonly skeletonPosters = Array.from({ length: 7 }, (_, i) => i);

  ngOnInit(): void {
    this.moviesService.loadDayTrending();
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }
}
