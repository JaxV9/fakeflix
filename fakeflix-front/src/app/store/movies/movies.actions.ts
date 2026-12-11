import { createActionGroup, props } from '@ngrx/store';
import { MovieSummary, MovieSummaryList, TrendingMoviesParams } from '../../models/movie';

export const MoviesActions = createActionGroup({
  source: 'Movies',
  events: {
    'Load Trending Movies': props<{ params: TrendingMoviesParams }>(),
    'Load Trending Movies Success': props<{ results: MovieSummary[] }>(),
    'Load Trending Movies Failure': props<{ error: string }>(),
  },
});
