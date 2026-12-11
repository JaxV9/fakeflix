import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { TrendingMoviesParams } from '../../models/movie';
import { MoviesActions } from './movies.actions';
import { moviesFeature } from './movies.reducer';

@Injectable({
  providedIn: 'root',
})
export class MoviesFacade {
  private store = inject(Store);

  readonly trendingMovies = this.store.selectSignal(moviesFeature.selectTrending);
  readonly loading = this.store.selectSignal(moviesFeature.selectLoading);
  readonly error = this.store.selectSignal(moviesFeature.selectError);

  loadTrendingMovies(params: TrendingMoviesParams): void {
    this.store.dispatch(MoviesActions.loadTrendingMovies({ params }));
  }
}
