import axios from 'axios';
import type { MoviesResponse, TmdbSearchResponse } from '../types/movie';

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
  const safePage = Math.max(1, page);

  const response = await tmdbApi.get<TmdbSearchResponse>('/search/movie', {
    params: {
      query: query.trim(),
      page: safePage,
    },
  });

  const resolvedTotalPages =
    response.data.total_page ?? response.data.total_pages ?? 0;

  return {
    results: response.data.results ?? [],
    total_page: resolvedTotalPages,
  };
}