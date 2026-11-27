export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
}

export interface TmdbSearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_page?: number;
}

export interface MoviesResponse {
  results: Movie[];
  total_page: number;
}