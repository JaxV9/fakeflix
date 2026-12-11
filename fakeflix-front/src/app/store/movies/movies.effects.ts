import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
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

}
