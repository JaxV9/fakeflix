import { createActionGroup, props } from '@ngrx/store';
import { Lang, MovieSummary, MovieSummaryList, MovieType, TrendingMoviesParams } from '../../models/movie';

export const MoviesActions = createActionGroup({
  source: 'Movies',
  events: {
    'Load Trending Movies': props<{ params: TrendingMoviesParams }>(),
    'Load Trending Movies Success': props<{ results: MovieSummary[] }>(),
    'Load Trending Movies Failure': props<{ error: string }>(),
    'Load Movies Type': props<{ lang: Lang }>(),
    'Load Movies Type Success': props<{ results: MovieType[] }>(),
    'Load Movies Type Failure': props<{ error: string }>(),
  },
});
