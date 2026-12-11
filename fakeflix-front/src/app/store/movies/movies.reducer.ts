import { createFeature, createReducer, on } from '@ngrx/store';
import { MovieSummary } from '../../models/movie';
import { MoviesActions } from './movies.actions';

export interface MoviesState {
  trending: MovieSummary[];
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  trending: [],
  loading: false,
  error: null,
};

export const moviesFeature = createFeature({
  name: 'movies',
  reducer: createReducer(
    initialState,
    on(MoviesActions.loadTrendingMovies, (state): MoviesState => ({ ...state, loading: true, error: null })),
    on(MoviesActions.loadTrendingMoviesSuccess, (state, { results }): MoviesState => ({
      ...state,
      trending: results,
      loading: false,
    })),
    on(MoviesActions.loadTrendingMoviesFailure, (state, { error }): MoviesState => ({
      ...state,
      loading: false,
      error,
    })),
  ),
});
