import { inject, Injectable } from '@angular/core';
import { TrendingMoviesParams } from '../models/movie';
import { MoviesFacade } from '../store/movies/movies.facade';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private facade = inject(MoviesFacade);

  readonly trending = this.facade.trendingMovies;
  readonly loading = this.facade.loading;
  readonly error = this.facade.error;

  private loadTrending(params: TrendingMoviesParams): void {
    this.facade.loadTrendingMovies(params);
  }

  loadDayTrending() {
    this.loadTrending({ period: 'day', lang: 'fr' });
  }

}
