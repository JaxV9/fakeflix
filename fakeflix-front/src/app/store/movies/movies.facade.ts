import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Lang, TrendingMoviesParams } from '../../models/movie';
import { MoviesActions } from './movies.actions';
import { moviesFeature } from './movies.reducer';

@Injectable({
  providedIn: 'root',
})
export class MoviesFacade {
  private store = inject(Store);

  readonly trendingMovies = this.store.selectSignal(moviesFeature.selectTrending);
  readonly moviesType = this.store.selectSignal(moviesFeature.selectMoviesType);
  readonly discoverMovies = this.store.selectSignal(moviesFeature.selectDiscover);
  readonly moviesHome = this.store.selectSignal(moviesFeature.selectMoviesHome);
  readonly moviesDetails = this.store.selectSignal(moviesFeature.selectMoviesDetails);
  readonly loading = this.store.selectSignal(moviesFeature.selectLoading);
  readonly error = this.store.selectSignal(moviesFeature.selectError);

  loadTrendingMovies(params: TrendingMoviesParams): void {
    this.store.dispatch(MoviesActions.loadTrendingMovies({ params }));
  }

  loadMoviesType(lang: Lang): void {
    this.store.dispatch(MoviesActions.loadMoviesType({ lang }));
  }

  setHomeGenres(genreIds: number[]): void {
    this.store.dispatch(MoviesActions.setHomeGenres({ genreIds }));
  }

  loadDiscoverMovies(typeId: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadDiscoverMovies({ typeId, lang }));
  }

  loadMovieDetails(id: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadMovieDetails({ id, lang }));
  }
}
