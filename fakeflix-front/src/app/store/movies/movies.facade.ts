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
  readonly allMovies = this.store.selectSignal(moviesFeature.selectAllMovies);
  readonly allMoviesPage = this.store.selectSignal(moviesFeature.selectAllMoviesPage);
  readonly allMoviesError = this.store.selectSignal(moviesFeature.selectAllMoviesError);
  readonly allTv = this.store.selectSignal(moviesFeature.selectAllTv);
  readonly allTvPage = this.store.selectSignal(moviesFeature.selectAllTvPage);
  readonly allTvError = this.store.selectSignal(moviesFeature.selectAllTvError);
  readonly discoverMovies = this.store.selectSignal(moviesFeature.selectDiscover);
  readonly discoverPages = this.store.selectSignal(moviesFeature.selectDiscoverPages);
  readonly discoverErrors = this.store.selectSignal(moviesFeature.selectDiscoverErrors);
  readonly moviesHome = this.store.selectSignal(moviesFeature.selectMoviesHome);
  readonly moviesDetails = this.store.selectSignal(moviesFeature.selectMoviesDetails);
  readonly searchResults = this.store.selectSignal(moviesFeature.selectSearchResults);
  readonly searchLoading = this.store.selectSignal(moviesFeature.selectSearchLoading);
  readonly searchError = this.store.selectSignal(moviesFeature.selectSearchError);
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

  loadAllMovies(page: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadAllMovies({ page, lang }));
  }

  loadNextAllMovies(lang: Lang): void {
    this.loadAllMovies(this.allMoviesPage() + 1, lang);
  }

  loadAllTv(page: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadAllTv({ page, lang }));
  }

  loadNextAllTv(lang: Lang): void {
    this.loadAllTv(this.allTvPage() + 1, lang);
  }

  loadDiscoverMovies(typeId: number, page: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadDiscoverMovies({ typeId, page, lang }));
  }

  loadNextDiscoverMovies(typeId: number, lang: Lang): void {
    const lastPage = this.discoverPages()[typeId] ?? 0;
    this.loadDiscoverMovies(typeId, lastPage + 1, lang);
  }

  loadMovieDetails(id: number, lang: Lang): void {
    this.store.dispatch(MoviesActions.loadMovieDetails({ id, lang }));
  }

  // An empty query clears the results: the API route needs a search term
  searchContent(query: string, lang: Lang): void {
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      this.store.dispatch(MoviesActions.searchContent({ query: trimmedQuery, lang }));
    } else {
      this.clearSearch();
    }
  }

  clearSearch(): void {
    this.store.dispatch(MoviesActions.clearSearch());
  }
}
