import { createFeature, createReducer, on } from '@ngrx/store';
import { MovieDetails, MovieSummary, MovieType } from '../../models/movie';
import { MoviesActions } from './movies.actions';

export interface MoviesState {
  trending: MovieSummary[];
  moviesType: MovieType[];
  // Discover results, keyed by genre id
  discover: Record<number, MovieSummary[]>;
  movieDetails: MovieDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  trending: [],
  moviesType: [],
  discover: {},
  movieDetails: null,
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
    on(MoviesActions.loadDiscoverMovies, (state): MoviesState => ({ ...state, loading: true, error: null })),
    on(MoviesActions.loadDiscoverMoviesSuccess, (state, { typeId, results }): MoviesState => ({
      ...state,
      discover: { ...state.discover, [typeId]: results },
      loading: false,
    })),
    on(MoviesActions.loadDiscoverMoviesFailure, (state, { error }): MoviesState => ({
      ...state,
      loading: false,
      error,
    })),
    on(MoviesActions.loadMovieDetails, (state): MoviesState => ({
      ...state,
      movieDetails: null,
      loading: true,
      error: null,
    })),
    on(MoviesActions.loadMovieDetailsSuccess, (state, { movie }): MoviesState => ({
      ...state,
      movieDetails: movie,
      loading: false,
    })),
    on(MoviesActions.loadMovieDetailsFailure, (state, { error }): MoviesState => ({
      ...state,
      loading: false,
      error,
    })),
  ),
});
