import { effect, inject, Injectable } from '@angular/core';
import { TrendingMoviesParams } from '../models/movie';
import { MoviesFacade } from '../store/movies/movies.facade';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private facade = inject(MoviesFacade);

  readonly trending = this.facade.trendingMovies;
  readonly moviesType = this.facade.moviesType;
  readonly discoverMovies = this.facade.discoverMovies;
  readonly moviesHome = this.facade.moviesHome;
  readonly movieDetails = this.facade.movieDetails;
  readonly loading = this.facade.loading;
  readonly error = this.facade.error;

  private loadTrending(params: TrendingMoviesParams): void {
    this.facade.loadTrendingMovies(params);
  }

  loadDayTrending() {
    this.loadTrending({ period: 'day', lang: 'fr' });
  }

  loadMoviesType() {
    this.facade.loadMoviesType('fr');
  }

  setHomeGenres(genreIds: number[]) {
    this.facade.setHomeGenres(genreIds);
  }

  loadDiscoverMovies(typeId: number) {
    this.facade.loadDiscoverMovies(typeId, 'fr');
  }

  loadMovieDetails(id: number) {
    this.facade.loadMovieDetails(id, 'fr');
  }

  constructor() {
    effect(() => {
      this.loadDayTrending();
      this.loadMoviesType();
    }, { allowSignalWrites: true })
  }

}
