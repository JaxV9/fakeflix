import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Lang, MovieDetails, MovieSummaryList, MovieType, SearchResult, TrendingMoviesParams } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private http = inject(HttpClient);
  private baseUrl = environment.httpBaseUrl.replace(/\/+$/, '');

  get<T>(path: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${path}`);
  }

  loadAllMovies(page: number, lang: Lang): Observable<MovieSummaryList> {
    return this.get<MovieSummaryList>(`/api/movies/${page}/${lang}`);
  }

  loadAllTv(page: number, lang: Lang): Observable<MovieSummaryList> {
    return this.get<MovieSummaryList>(`/api/tv/${page}/${lang}`);
  }

  loadTrendingMovies(params: TrendingMoviesParams): Observable<MovieSummaryList> {
    return this.get<MovieSummaryList>(`/api/movies/trend/${params.period}/${params.lang}`);
  }

  loadMoviesType(lang: Lang): Observable<MovieType[]> {
    return this.get<MovieType[]>(`/api/movies/types/${lang}`);
  }

  loadDiscoverMovies(typeId: number, page: number, lang: Lang): Observable<MovieSummaryList> {
    return this.get<MovieSummaryList>(`/api/movies/discover/${typeId}/${page}/${lang}`);
  }

  searchContent(query: string, lang: Lang): Observable<SearchResult[]> {
    return this.get<SearchResult[]>(`/api/all/search/${lang}?content=${encodeURIComponent(query)}`);
  }

  loadMovieDetails(id: number, lang: Lang): Observable<MovieDetails> {
    return this.get<MovieDetails>(`/api/movies/movie/${id}/${lang}`);
  }
}
