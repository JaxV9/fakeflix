import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { TrendingMoviesParams } from '../models/movie';
import { MoviesFacade } from '../store/movies/movies.facade';

const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const RANDOM_GENRES_COUNT = 3;

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private facade = inject(MoviesFacade);

  readonly trending = this.facade.trendingMovies;
  readonly moviesType = this.facade.moviesType;
  readonly discoverMovies = this.facade.discoverMovies;
  readonly discoverErrors = this.facade.discoverErrors;
  readonly moviesHome = this.facade.moviesHome;
  readonly moviesDetails = this.facade.moviesDetails;
  readonly loading = this.facade.loading;
  readonly error = this.facade.error;

  readonly heroMovies = computed(() => this.trending().slice(0, 3));
  readonly isLoading = computed(() => this.loading() || (!this.trending().length && !this.error()));

  // Picked once per app load: moviesType only changes when the genres are fetched
  readonly randomGenres = computed(() =>
    [...this.moviesType()].sort(() => Math.random() - 0.5).slice(0, RANDOM_GENRES_COUNT),
  );

  readonly allMovies = computed(() => (this.facade.allMoviesPage() ? this.facade.allMovies() : undefined));
  readonly allMoviesFailed = computed(() => this.facade.allMoviesError() !== null);

  readonly allTv = computed(() => (this.facade.allTvPage() ? this.facade.allTv() : undefined));
  readonly allTvFailed = computed(() => this.facade.allTvError() !== null);

  readonly searchResults = this.facade.searchResults;
  readonly searchLoading = this.facade.searchLoading;
  readonly searchError = this.facade.searchError;

  private readonly selectedMovieId = signal<number | null>(null);

  readonly movie = computed(() => this.moviesDetails().find((m) => m.id === this.selectedMovieId()));
  readonly backdropUrl = computed(() => this.getImageUrl(this.movie()?.backdrop_path, 'original'));
  readonly posterUrl = computed(() => this.getImageUrl(this.movie()?.poster_path, 'w500'));
  readonly year = computed(() => this.formatYear(this.movie()?.release_date));
  readonly rating = computed(() => {
    const movie = this.movie();
    return movie ? this.formatRating(movie.vote_average) : null;
  });
  readonly runtime = computed(() => this.formatRuntime(this.movie()?.runtime));

  // Based on the first genre of the movie
  readonly sameGenreMovies = computed(() => {
    const movie = this.movie();
    const genreId = movie?.genres[0]?.id;
    if (genreId === undefined) return [];
    return (this.discoverMovies()[genreId] ?? []).filter((m) => m.id !== movie?.id);
  });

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
    const movies = this.discoverMovies()[typeId]
    if (movies === undefined) {
      this.facade.loadDiscoverMovies(typeId, 1, 'fr');
    }
  }

  loadNextDiscoverMovies(typeId: number) {
    this.facade.loadNextDiscoverMovies(typeId, 'fr');
  }

  // Requests the page that failed, and the genre names if they are missing too
  retryDiscoverMovies(typeId: number) {
    if (!this.moviesType().length) this.loadMoviesType();
    this.loadNextDiscoverMovies(typeId);
  }

  loadAllMovies() {
    if (!this.facade.allMoviesPage()) this.loadNextAllMovies();
  }

  loadNextAllMovies() {
    this.facade.loadNextAllMovies('fr');
  }

  loadAllTv() {
    if (!this.facade.allTvPage()) this.loadNextAllTv();
  }

  loadNextAllTv() {
    this.facade.loadNextAllTv('fr');
  }

  search(query: string) {
    this.facade.searchContent(query, 'fr');
  }

  selectMovie(id: number) {
    this.selectedMovieId.set(id);
    this.loadMovieDetails(id);
  }

  private loadMovieDetails(id: number) {
    const moviesDetails = this.moviesDetails().filter((movie) => movie.id === id);
    if (moviesDetails.length === 0) {
      this.facade.loadMovieDetails(id, 'fr');
    }
  }

  private getImageUrl(path: string | null | undefined, size: 'w500' | 'original'): string | null {
    return path ? `${TMDB_IMAGE_BASE_URL}/${size}${path}` : null;
  }

  formatYear(releaseDate: string | null | undefined): string | null {
    return releaseDate?.slice(0, 4) || null;
  }

  private formatRating(rating: number): string {
    return rating.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  private formatRuntime(minutes: number | null | undefined): string | null {
    if (!minutes) return null;
    return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`;
  }

  constructor() {
    effect(() => {
      if (this.trending().length === 0) {
        this.loadDayTrending();
      }
    }, { allowSignalWrites: true })
    effect(() => {
      if (this.moviesType().length === 0) {
        this.loadMoviesType();
      }
    }, { allowSignalWrites: true })
  }

}
