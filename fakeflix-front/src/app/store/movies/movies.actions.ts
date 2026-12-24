import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Lang, MovieDetails, MovieSummary, MovieSummaryList, MovieType, SearchResult, TrendingMoviesParams } from '../../models/movie';

export const MoviesActions = createActionGroup({
  source: 'Movies',
  events: {
    'Load Trending Movies': props<{ params: TrendingMoviesParams }>(),
    'Load Trending Movies Success': props<{ results: MovieSummary[] }>(),
    'Load Trending Movies Failure': props<{ error: string }>(),
    'Load Movies Type': props<{ lang: Lang }>(),
    'Load Movies Type Success': props<{ results: MovieType[] }>(),
    'Load Movies Type Failure': props<{ error: string }>(),
    'Set Home Genres': props<{ genreIds: number[] }>(),
    'Load All Movies': props<{ page: number; lang: Lang }>(),
    'Load All Movies Success': props<{ page: number; results: MovieSummary[] }>(),
    'Load All Movies Failure': props<{ error: string }>(),
    'Load All Tv': props<{ page: number; lang: Lang }>(),
    'Load All Tv Success': props<{ page: number; results: MovieSummary[] }>(),
    'Load All Tv Failure': props<{ error: string }>(),
    'Load Discover Movies': props<{ typeId: number; page: number; lang: Lang }>(),
    'Load Discover Movies Success': props<{ typeId: number; page: number; results: MovieSummary[] }>(),
    'Load Discover Movies Failure': props<{ typeId: number; error: string }>(),
    'Load Movie Details': props<{ id: number; lang: Lang }>(),
    'Load Movie Details Success': props<{ movie: MovieDetails }>(),
    'Load Movie Details Failure': props<{ error: string }>(),
    'Search Content': props<{ query: string; lang: Lang }>(),
    'Search Content Success': props<{ results: SearchResult[] }>(),
    'Search Content Failure': props<{ error: string }>(),
    'Clear Search': emptyProps(),
  },
});
