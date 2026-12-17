import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MovieSummary } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';
import { HeroComponent } from '../../components/ui/hero/hero.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { MoviesTypeCarouselComponent } from '../../components/movies-type-carousel/movies-type-carousel.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, NavbarComponent, SkeletonComponent, CarouselComponent, MoviesTypeCarouselComponent, PosterCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly moviesService = inject(MoviesService);
  private router = inject(Router);

  protected openMovie(movie: MovieSummary): void {
    this.router.navigate(['/movie', movie.id]);
  }

  constructor() {
    effect(() => {
      const genres = this.moviesService.randomGenres();
      this.moviesService.setHomeGenres(genres.map((genre) => genre.id));
      genres.forEach((genre) => this.moviesService.loadDiscoverMovies(genre.id));
    }, { allowSignalWrites: true });
  }

  protected readonly skeletonPosters = Array.from({ length: 7 }, (_, i) => i);
}
