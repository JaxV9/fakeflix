import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { IconComponent } from '../../components/ui/icon/icon.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';

// The details endpoint returns raw TMDB paths, unlike the summary lists
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [ButtonComponent, CarouselComponent, IconComponent, NavbarComponent, SkeletonComponent],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailsComponent {
  private moviesService = inject(MoviesService);

  // Bound from the :id route param
  readonly id = input.required<string>();

  protected readonly movie = this.moviesService.movieDetails;
  private readonly discoverMovies = this.moviesService.discoverMovies;
  protected readonly loading = this.moviesService.loading;
  protected readonly error = this.moviesService.error;

  protected readonly backdropUrl = computed(() => this.imageUrl(this.movie()?.backdrop_path, 'original'));
  protected readonly posterUrl = computed(() => this.imageUrl(this.movie()?.poster_path, 'w500'));
  protected readonly year = computed(() => this.movie()?.release_date?.slice(0, 4) || null);
  protected readonly rating = computed(() =>
    this.movie()?.vote_average.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  );
  protected readonly runtime = computed(() => {
    const minutes = this.movie()?.runtime;
    if (!minutes) return null;
    return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`;
  });

  // Discover is based on the first genre of the movie
  private readonly genreId = computed(() => this.movie()?.genres[0]?.id);
  protected readonly sameGenreMovies = computed(() => {
    const genreId = this.genreId();
    if (genreId === undefined) return [];
    return (this.discoverMovies()[genreId] ?? []).filter((m) => m.id !== this.movie()?.id);
  });

  constructor() {
    effect(() => this.moviesService.loadMovieDetails(Number(this.id())), { allowSignalWrites: true });
    effect(() => {
      const genreId = this.genreId();
      if (genreId !== undefined) this.moviesService.loadDiscoverMovies(genreId);
    }, { allowSignalWrites: true });
  }

  private imageUrl(path: string | null | undefined, size: string): string | null {
    return path ? `${TMDB_IMAGE_BASE_URL}/${size}${path}` : null;
  }
}
