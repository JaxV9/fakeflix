import { createFeature, createReducer, on } from '@ngrx/store';
import { MovieDetails, MovieSummary, MovieType, SearchResult } from '../../models/movie';
import { MoviesActions } from './movies.actions';

// Movies displayed on the home page, without duplicates across carousels
export interface MoviesHome {
  trending: MovieSummary[];
  byGenre: Partial<Record<number, MovieSummary[]>>;
}

export interface MoviesState {
  trending: MovieSummary[];
  moviesType: MovieType[];
  allMovies: MovieSummary[];
  allMoviesPage: number;
  allMoviesError: string | null;
  allTv: MovieSummary[];
  allTvPage: number;
  allTvError: string | null;
  discover: Partial<Record<number, MovieSummary[]>>;
  discoverPages: Partial<Record<number, number>>;
  discoverErrors: Partial<Record<number, boolean>>;
  homeGenreIds: number[];
  moviesHome: MoviesHome;
  moviesDetails: MovieDetails[];
  searchResults: SearchResult[];
  searchLoading: boolean;
  searchError: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  trending: [],
  moviesType: [],
  allMovies: [],
  allMoviesPage: 0,
  allMoviesError: null,
  allTv: [],
  allTvPage: 0,
  allTvError: null,
  discover: {},
  discoverPages: {},
  discoverErrors: {},
  homeGenreIds: [],
  moviesHome: { trending: [], byGenre: {} },
  moviesDetails: [],
  searchResults: [],
  searchLoading: false,
  searchError: null,
  loading: false,
  error: null,
};

function buildMoviesHome(state: MoviesState): MoviesHome {
  const seen = new Set<number>();
  const keepNew = (movies: MovieSummary[]): MovieSummary[] =>
    movies.filter((movie) => {
      if (seen.has(movie.id)) return false;
      seen.add(movie.id);
      return true;
    });

  const trending = keepNew(state.trending);
  const byGenre: MoviesHome['byGenre'] = {};
  for (const genreId of state.homeGenreIds) {
    byGenre[genreId] = keepNew(state.discover[genreId] ?? []);
  }
  return { trending, byGenre };
}

function appendNewMovies(current: MovieSummary[], next: MovieSummary[]): MovieSummary[] {
  const ids = new Set(current.map((movie) => movie.id));
  return [...current, ...next.filter((movie) => !ids.has(movie.id))];
}

function withMoviesHome(state: MoviesState): MoviesState {
  return { ...state, moviesHome: buildMoviesHome(state) };
}

export const moviesFeature = createFeature({
  name: 'movies',
  reducer: createReducer(
    initialState,
    on(MoviesActions.loadTrendingMovies, (state): MoviesState => ({ ...state, loading: true, error: null })),
    on(MoviesActions.loadTrendingMoviesSuccess, (state, { results }): MoviesState => withMoviesHome({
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
    // Discover is secondary content: it must not touch the global loading/error flags that drive the page skeleton
    on(MoviesActions.setHomeGenres, (state, { genreIds }): MoviesState => withMoviesHome({
      ...state,
      homeGenreIds: genreIds,
    })),
    on(MoviesActions.loadAllMovies, (state): MoviesState => ({
      ...state,
      allMoviesError: null,
    })),
    on(MoviesActions.loadAllMoviesSuccess, (state, { page, results }): MoviesState => ({
      ...state,
      allMovies: appendNewMovies(state.allMovies, results),
      allMoviesPage: page,
    })),
    on(MoviesActions.loadAllMoviesFailure, (state, { error }): MoviesState => ({
      ...state,
      allMoviesError: error,
    })),
    on(MoviesActions.loadAllTv, (state): MoviesState => ({
      ...state,
      allTvError: null,
    })),
    on(MoviesActions.loadAllTvSuccess, (state, { page, results }): MoviesState => ({
      ...state,
      allTv: appendNewMovies(state.allTv, results),
      allTvPage: page,
    })),
    on(MoviesActions.loadAllTvFailure, (state, { error }): MoviesState => ({
      ...state,
      allTvError: error,
    })),
    on(MoviesActions.loadDiscoverMovies, (state, { typeId }): MoviesState => ({
      ...state,
      discoverErrors: { ...state.discoverErrors, [typeId]: false },
    })),
    on(MoviesActions.loadDiscoverMoviesFailure, (state, { typeId }): MoviesState => ({
      ...state,
      discoverErrors: { ...state.discoverErrors, [typeId]: true },
    })),
    on(MoviesActions.loadDiscoverMoviesSuccess, (state, { typeId, page, results }): MoviesState => withMoviesHome({
      ...state,
      discover: { ...state.discover, [typeId]: appendNewMovies(state.discover[typeId] ?? [], results) },
      discoverPages: { ...state.discoverPages, [typeId]: page },
    })),
    on(MoviesActions.loadMovieDetails, (state): MoviesState => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(MoviesActions.loadMovieDetailsSuccess, (state, { movie }): MoviesState => ({
      ...state,
      moviesDetails: [...state.moviesDetails.filter((m) => m.id !== movie.id), movie],
      loading: false,
    })),
    on(MoviesActions.loadMovieDetailsFailure, (state, { error }): MoviesState => ({
      ...state,
      loading: false,
      error,
    })),
    // Search has its own flags so that typing a query does not bring back the page skeleton
    on(MoviesActions.searchContent, (state): MoviesState => ({
      ...state,
      searchLoading: true,
      searchError: null,
    })),
    on(MoviesActions.searchContentSuccess, (state, { results }): MoviesState => ({
      ...state,
      searchResults: results,
      searchLoading: false,
    })),
    on(MoviesActions.searchContentFailure, (state, { error }): MoviesState => ({
      ...state,
      searchResults: [],
      searchLoading: false,
      searchError: error,
    })),
    on(MoviesActions.clearSearch, (state): MoviesState => ({
      ...state,
      searchResults: [],
      searchLoading: false,
      searchError: null,
    })),
  ),
});
