import { ChangeDetectionStrategy, Component, computed, inject, input, OnChanges } from '@angular/core';
import { MovieGridComponent } from '../../components/movie-grid/movie-grid.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-genre-movies',
  standalone: true,
  imports: [MovieGridComponent, NavbarComponent],
  templateUrl: './genre-movies.component.html',
  styleUrl: './genre-movies.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenreMoviesComponent implements OnChanges {
  readonly moviesService = inject(MoviesService);

  // Bound from the :typeId route param
  readonly typeId = input.required<string>();

  protected readonly genreName = computed(
    () => this.moviesService.moviesType().find((type) => type.id === Number(this.typeId()))?.name,
  );
  protected readonly movies = computed(() => this.moviesService.discoverMovies()[Number(this.typeId())]);

  protected readonly failed = computed(() => this.moviesService.discoverErrors()[Number(this.typeId())]);

  ngOnChanges(): void {
    this.moviesService.loadDiscoverMovies(Number(this.typeId()));
  }

  protected loadMore(): void {
    this.moviesService.loadNextDiscoverMovies(Number(this.typeId()));
  }

  protected retry(): void {
    this.moviesService.retryDiscoverMovies(Number(this.typeId()));
  }
}
