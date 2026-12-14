import { createFeature, createReducer, on } from '@ngrx/store';
import { MovieSummary, MovieType } from '../../models/movie';
import { MoviesActions } from './movies.actions';

export interface MoviesState {
  trending: MovieSummary[];
  moviesType: MovieType[];
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  trending: [],
  moviesType: [],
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
    on(MoviesActions.loadMoviesTypeSuccess, (state, { results }): MoviesState => ({
      ...state,
      moviesType: results,
      loading: false,
    })),
    on(MoviesActions.loadMoviesTypeFailure, (state, { error }): MoviesState => ({
      ...state,
      loading: false,
      error,
    })),
  ),
});
