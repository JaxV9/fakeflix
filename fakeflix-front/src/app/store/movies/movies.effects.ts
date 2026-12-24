import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, mergeMap, of, switchMap, takeUntil } from 'rxjs';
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

  loadAllMovies = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadAllMovies),
      // exhaustMap: ignores new requests while a page is still loading
      exhaustMap((action) => {
        return this.httpService.loadAllMovies(action.page, action.lang).pipe(
          map((response) => MoviesActions.loadAllMoviesSuccess({ page: response.page, results: response.results })),
          catchError((error) => {
            return of(MoviesActions.loadAllMoviesFailure({ error: error?.message ?? String(error) }));
          })
        )
      })
    )
  })

  loadAllTv = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.loadAllTv),
      // exhaustMap: ignores new requests while a page is still loading
      exhaustMap((action) => {
        return this.httpService.loadAllTv(action.page, action.lang).pipe(
          map((response) => MoviesActions.loadAllTvSuccess({ page: response.page, results: response.results })),
          catchError((error) => {
            return of(MoviesActions.loadAllTvFailure({ error: error?.message ?? String(error) }));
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

  searchContent = createEffect(() => {
    return this.actions$.pipe(
      ofType(MoviesActions.searchContent),
      switchMap((action) => {
        return this.httpService.searchContent(action.query, action.lang).pipe(
          map((results) => MoviesActions.searchContentSuccess({
            results: results.filter((result) => result.media_type === 'movie' || result.media_type === 'tv'),
          })),
          catchError((error) => {
            return of(MoviesActions.searchContentFailure({ error: error?.message ?? String(error) }));
          }),
          takeUntil(this.actions$.pipe(ofType(MoviesActions.clearSearch))),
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
