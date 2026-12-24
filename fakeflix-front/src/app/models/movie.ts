export type TrendPeriod = 'day' | 'week';
export type Lang = 'fr' | 'en';

export interface TrendingMoviesParams {
  period: TrendPeriod;
  lang: Lang;
}

export interface MovieSummary {
  id: number;
  title: string;
  original_title: string;
  original_language: string;
  overview: string;
  // Image URLs in every TMDB size (the API spells "High" as "Hight")
  backdropSmallPath: string;
  backdropMediumPath: string;
  backdropHightPath: string;
  backdropOriginalPath: string;
  posterSmallPath: string;
  posterMediumPath: string;
  posterHightPath: string;
  posterOriginalPath: string;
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

export interface SearchResult {
  id: number;
  title: string;
  release_date: string | null;
  media_type: 'movie' | 'tv';
  posterMediumPath: string | null;
}

export interface MovieType {
  id: number;
  name: string;
}

export interface MovieDetails {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: unknown | null;
  budget: number;
  genres: MovieType[];
  homepage: string;
  id: number;
  imdb_id: string | null;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  runtime: number | null;
  title: string;
  vote_average: number;
  vote_count: number;
}