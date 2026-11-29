import {
  TMDB_API_KEY,
  TMDB_BASE_URL,
  TMDB_IMAGE_BASE,
  TMDB_BACKDROP_SIZE,
  TMDB_POSTER_SIZE,
  TMDB_PROFILE_SIZE,
} from './config.js';
import { MOCK_MOVIES, formatMockDetail } from './mockMovies.js';

const SESSION_CACHE_PREFIX = 'cs_tmdb_cache_';

const getSessionCache = (key) => {
  try {
    const raw = sessionStorage.getItem(SESSION_CACHE_PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setSessionCache = (key, data) => {
  try {
    sessionStorage.setItem(SESSION_CACHE_PREFIX + key, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
};

const req = async (endpoint, params = {}) => {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', TMDB_API_KEY);
  Object.entries(params).forEach(([k, v]) => v !== undefined && v !== '' && url.searchParams.set(k, v));

  const cacheKey = url.pathname + url.search;
  const cached = getSessionCache(cacheKey);
  if (cached) return cached;

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB ${res.status}: ${res.statusText}`);
  const data = await res.json();
  setSessionCache(cacheKey, data);
  return data;
};

const withFallback = async (fn, fallbackFn) => {
  try {
    return await fn();
  } catch (err) {
    console.warn('TMDB request failed, using fallback data:', err.message);
    return fallbackFn();
  }
};

export const getTrending = (timeWindow = 'week') =>
  withFallback(
    () => req(`/trending/movie/${timeWindow}`),
    () => ({ results: MOCK_MOVIES, total_pages: 1 })
  );

export const getPopular = (page = 1) =>
  withFallback(
    () => req('/movie/popular', { page }),
    () => ({ results: [...MOCK_MOVIES].sort((a, b) => b.popularity - a.popularity), total_pages: 1 })
  );

export const getTopRated = (page = 1) =>
  withFallback(
    () => req('/movie/top_rated', { page }),
    () => ({ results: [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average), total_pages: 1 })
  );

export const getUpcoming = (page = 1) =>
  withFallback(
    () => req('/movie/upcoming', { page }),
    () => ({ results: [...MOCK_MOVIES].sort((a, b) => (b.release_date || '').localeCompare(a.release_date || '')), total_pages: 1 })
  );

export const getNowPlaying = (page = 1) =>
  withFallback(
    () => req('/movie/now_playing', { page }),
    () => ({ results: MOCK_MOVIES, total_pages: 1 })
  );

export const getMovieDetails = (id) =>
  withFallback(
    () => req(`/movie/${id}`, { append_to_response: 'credits,videos,similar,reviews' }),
    () => {
      const found = MOCK_MOVIES.find((m) => String(m.id) === String(id)) || MOCK_MOVIES[0];
      return formatMockDetail(found);
    }
  );

export const searchMovies = (query, page = 1) =>
  withFallback(
    () => req('/search/movie', { query, page }),
    () => {
      const q = (query || '').toLowerCase();
      const results = MOCK_MOVIES.filter((m) => m.title.toLowerCase().includes(q));
      return { results, total_pages: 1 };
    }
  );

export const discoverMovies = (params = {}) =>
  withFallback(
    () => req('/discover/movie', params),
    () => {
      let list = [...MOCK_MOVIES];
      if (params.with_genres) {
        const gid = Number(params.with_genres);
        list = list.filter((m) => m.genre_ids?.includes(gid));
      }
      if (params.primary_release_year) {
        const y = String(params.primary_release_year);
        list = list.filter((m) => m.release_date?.startsWith(y));
      }
      if (params['vote_average.gte']) {
        const minR = Number(params['vote_average.gte']);
        list = list.filter((m) => m.vote_average >= minR);
      }
      return { results: list, total_pages: 1 };
    }
  );

export const getMoviesByGenre = (genreId, page = 1) =>
  discoverMovies({ with_genres: genreId, sort_by: 'popularity.desc', page });

export const getGenres = () =>
  req('/genre/movie/list');

export const getImage = (path, size = 'w500') =>
  path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;

export const getPosterUrl = (path) => getImage(path, TMDB_POSTER_SIZE);
export const getBackdropUrl = (path) => getImage(path, TMDB_BACKDROP_SIZE);
export const getProfileUrl = (path) => getImage(path, TMDB_PROFILE_SIZE);

export const getTrailerKey = (videos) => {
  if (!videos?.results) return null;
  const trailers = videos.results.filter(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  );
  return trailers[0]?.key || null;
};

export const formatRuntime = (minutes) => {
  if (!minutes) return 'N/A';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return 'TBA';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
};
