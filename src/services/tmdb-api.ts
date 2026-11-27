import axios from 'axios';
import type { Movie } from '../types/movie';

export interface MoviesResponse {
  results: Movie[];
  total_page: number;
}

interface TmdbApiResponse {
  results: Movie[];
  total_pages?: number;
  total_page?: number;
}

const token = import.meta.env.VITE_TMDB_TOKEN;

const tmdbApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export async function fetchMoviesByQuery(
  query: string,
  page: number
): Promise<MoviesResponse> {
  const response = await tmdbApi.get<TmdbApiResponse>('/search/movie', {
    params: {
      query,
      page,
    },
  });

  return {
    results: response.data.results ?? [],
    total_page: response.data.total_page ?? response.data.total_pages ?? 0,
  };
}