import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { HttpService } from '../../services/http.service';
import { MoviesActions } from './movies.actions';

@Injectable()
export class MoviesEffects {
  private actions$ = inject(Actions);
  private httpService = inject(HttpService);


  loadTrendingMovies = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadTrendingMovies),
      switchMap((action) => {
        return this.httpService.loadTrendingMovies(action.params).pipe(
          switchMap((response => of(
            MoviesActions.loadTrendingMoviesSuccess({ results: response.results })
          ))),
          catchError((error) => {
            return of(MoviesActions.loadTrendingMoviesFailure({ error: error?.message ?? String(error) }));
          })
        )
      })
    )
  })

  loadMoviesType = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadMoviesType),
      switchMap((action) => {
        return this.httpService.loadMoviesType(action.lang).pipe(
          switchMap((response => of(
            MoviesActions.loadMoviesTypeSuccess({ results: response })
          ))),
          catchError((error) => {
            return of(MoviesActions.loadMoviesTypeFailure({ error: error?.message ?? String(error) }));
          })
        )
      })
    )
  })

  loadDiscoverMovies = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadDiscoverMovies),
      // mergeMap: several genre carousels can load in parallel without cancelling each other
      mergeMap((action) => {
        return this.httpService.loadDiscoverMovies(action.typeId, action.page, action.lang).pipe(
          map((response) => MoviesActions.loadDiscoverMoviesSuccess({ typeId: action.typeId, page: response.page, results: response.results })),
          catchError((error) => {
            return of(MoviesActions.loadDiscoverMoviesFailure({ typeId: action.typeId, error: error?.message ?? String(error) }));
          })
        )
      })
    )
  })

  loadMovieDetails = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadMovieDetails),
      switchMap((action) => {
        return this.httpService.loadMovieDetails(action.id, action.lang).pipe(
          map((movie) => MoviesActions.loadMovieDetailsSuccess({ movie })),
          catchError((error) => {
            return of(MoviesActions.loadMovieDetailsFailure({ error: error?.message ?? String(error) }));
          })
        )
      })
    )
  })

}
