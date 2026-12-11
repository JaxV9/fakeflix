export type TrendPeriod = 'day' | 'week';
export type ImageWidth = 'w300' | 'w780' | 'w1280' | 'original';
export type Lang = 'fr' | 'en';

export interface TrendingMoviesParams {
  period: TrendPeriod;
  width: ImageWidth;
  lang: Lang;
}

export interface MovieSummary {
  id: number;
  title: string;
  original_title: string;
  original_language: string;
  overview: string;
  backdrop_path: string;
  poster_path: string;
  release_date: string;
  genre_ids: number[];
  popularity: number;
  vote_average: number;
  vote_count: number;
  media_type: string;
  adult: boolean;
  softcore: boolean;
  video: boolean;
}

export interface MovieSummaryList {
  page: number;
  results: MovieSummary[];
}
