import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MovieSummary } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';
import { HeroComponent } from '../../components/ui/hero/hero.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { MoviesTypeCarouselComponent } from '../../components/movies-type-carousel/movies-type-carousel.component';

const RANDOM_GENRES_COUNT = 3;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, NavbarComponent, SkeletonComponent, CarouselComponent, MoviesTypeCarouselComponent, PosterCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private moviesService = inject(MoviesService);
  private router = inject(Router);

  protected readonly trending = this.moviesService.trending;
  protected readonly loading = this.moviesService.loading;
  protected readonly error = this.moviesService.error;

  protected readonly heroMovies = computed(() => this.trending().slice(0, 3));
  protected readonly isLoading = computed(() => this.loading() || (!this.trending().length && !this.error()));

  protected openMovie(movie: MovieSummary): void {
    this.router.navigate(['/movie', movie.id]);
  }

  protected readonly moviesHome = this.moviesService.moviesHome;

  // Picked once per page load: moviesType only changes when the genres are fetched
  protected readonly randomGenres = computed(() =>
    [...this.moviesService.moviesType()].sort(() => Math.random() - 0.5).slice(0, RANDOM_GENRES_COUNT),
  );

  constructor() {
    effect(() => {
      const genres = this.randomGenres();
      this.moviesService.setHomeGenres(genres.map((genre) => genre.id));
      genres.forEach((genre) => this.moviesService.loadDiscoverMovies(genre.id));
    }, { allowSignalWrites: true });
  }

  protected readonly skeletonPosters = Array.from({ length: 7 }, (_, i) => i);

}
