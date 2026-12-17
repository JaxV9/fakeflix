import { ChangeDetectionStrategy, Component, effect, inject, input, OnChanges } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { IconComponent } from '../../components/ui/icon/icon.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [RouterLink, ButtonComponent, CarouselComponent, IconComponent, NavbarComponent, SkeletonComponent],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailsComponent implements OnChanges {
  readonly moviesService = inject(MoviesService);

  private readonly title = inject(Title);

  // Bound from the :id route param
  readonly id = input.required<string>();

  constructor() {
    effect(() => {
      const movie = this.moviesService.movie();
      if (movie) this.title.setTitle(`${movie.title} – Fakeflix`);
    });
    effect(() => {
      const genreId = this.moviesService.movie()?.genres[0]?.id;
      if (genreId !== undefined) this.moviesService.loadDiscoverMovies(genreId);
    }, { allowSignalWrites: true });
  }

  // Runs before rendering, so the previously selected movie is never displayed
  ngOnChanges(): void {
    this.moviesService.selectMovie(Number(this.id()));
  }
}
