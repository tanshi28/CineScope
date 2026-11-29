import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal, ChevronDown, Sparkles, RotateCcw } from 'lucide-react';
import { discoverMovies, searchMovies } from '../services/tmdb';
import { GENRES, SORT_OPTIONS, YEARS } from '../services/config';
import MovieCard from '../components/common/MovieCard';
import { MovieGridSkeleton } from '../components/common/LoadingSkeleton';
import './Explore.css';

const RATINGS = [
  { label: 'Any Rating', value: '' },
  { label: '9+ Masterpiece', value: '9' },
  { label: '8+ Great Film', value: '8' },
  { label: '7+ Recommended', value: '7' },
  { label: '6+ Good Watch', value: '6' },
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filter state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [genre, setGenre] = useState(searchParams.get('genre') || '');
  const [year, setYear] = useState(searchParams.get('year') || '');
  const [rating, setRating] = useState(searchParams.get('rating') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popularity.desc');

  const fetchMovies = useCallback(
    async (pg = 1) => {
      setLoading(true);
      try {
        let data;
        if (search.trim()) {
          data = await searchMovies(search.trim(), pg);
        } else {
          const params = {
            sort_by: sortBy,
            page: pg,
            with_genres: genre || undefined,
            primary_release_year: year || undefined,
            'vote_average.gte': rating || undefined,
            'vote_count.gte': 50,
          };
          data = await discoverMovies(params);
        }
        setMovies(pg === 1 ? data.results || [] : (prev) => [...prev, ...(data.results || [])]);
        setTotalPages(Math.min(data.total_pages || 1, 20));
        setPage(pg);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    },
    [search, genre, year, rating, sortBy]
  );

  useEffect(() => {
    setPage(1);
    fetchMovies(1);
  }, [fetchMovies]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchMovies(1);
    const params = {};
    if (search) params.search = search;
    if (genre) params.genre = genre;
    if (year) params.year = year;
    if (rating) params.rating = rating;
    if (sortBy) params.sort = sortBy;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch('');
    setGenre('');
    setYear('');
    setRating('');
    setSortBy('popularity.desc');
    setSearchParams({});
  };

  const hasFilters = search || genre || year || rating || sortBy !== 'popularity.desc';

  // Extra client-side sorting & rating filter when search query is active
  const displayMovies = search.trim()
    ? [...movies]
        .sort((a, b) => {
          if (sortBy === 'vote_average.desc') return b.vote_average - a.vote_average;
          if (sortBy === 'primary_release_date.desc')
            return b.release_date?.localeCompare(a.release_date || '') || 0;
          if (sortBy === 'primary_release_date.asc')
            return a.release_date?.localeCompare(b.release_date || '') || 0;
          if (sortBy === 'title.asc') return a.title.localeCompare(b.title);
          return b.popularity - a.popularity;
        })
        .filter((m) => !rating || m.vote_average >= Number(rating))
    : movies;

  const selectedGenreObj = GENRES.find((g) => String(g.id) === String(genre));

  return (
    <main className="page explore-page">
      {/* Header Banner */}
      <section className="explore__header">
        <div className="container">
          <div className="explore__header-badge">
            <Sparkles size={14} />
            <span>Discover Cinema</span>
          </div>
          <h1 className="explore__title">Explore Movies</h1>
          <p className="explore__subtitle">
            Search titles, filter by genres, release year, or ratings to uncover your next obsession.
          </p>

          {/* Search + Action Bar */}
          <form className="explore__search-bar" onSubmit={handleSearch}>
            <div className="explore__search-input-wrap">
              <Search size={18} className="explore__search-icon" />
              <input
                type="text"
                className="explore__search-input"
                placeholder="Search by title (e.g. Inception, Dune, Spider-Man)…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="explore__search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search input"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button type="submit" className="btn btn-primary explore__search-btn">
              Search
            </button>

            <button
              type="button"
              className={`btn btn-outline explore__filter-btn ${
                filtersOpen ? 'explore__filter-btn--active' : ''
              }`}
              onClick={() => setFiltersOpen((prev) => !prev)}
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
              {hasFilters && <span className="explore__filter-dot" />}
            </button>

            {hasFilters && (
              <button
                type="button"
                className="btn btn-ghost btn-sm explore__clear-btn"
                onClick={clearFilters}
              >
                <RotateCcw size={14} /> Reset
              </button>
            )}
          </form>

          {/* Active Filter Pills */}
          {hasFilters && (
            <div className="explore__active-pills">
              {search && (
                <span className="badge badge-purple explore__active-pill">
                  Search: "{search}"
                  <button onClick={() => setSearch('')} aria-label="Remove search filter">
                    <X size={12} />
                  </button>
                </span>
              )}
              {genre && selectedGenreObj && (
                <span className="badge badge-purple explore__active-pill">
                  Genre: {selectedGenreObj.name}
                  <button onClick={() => setGenre('')} aria-label="Remove genre filter">
                    <X size={12} />
                  </button>
                </span>
              )}
              {year && (
                <span className="badge badge-teal explore__active-pill">
                  Year: {year}
                  <button onClick={() => setYear('')} aria-label="Remove year filter">
                    <X size={12} />
                  </button>
                </span>
              )}
              {rating && (
                <span className="badge badge-gold explore__active-pill">
                  Rating: {rating}+ Stars
                  <button onClick={() => setRating('')} aria-label="Remove rating filter">
                    <X size={12} />
                  </button>
                </span>
              )}
              {sortBy !== 'popularity.desc' && (
                <span className="badge badge-purple explore__active-pill">
                  Sort: {SORT_OPTIONS.find((s) => s.value === sortBy)?.label}
                  <button
                    onClick={() => setSortBy('popularity.desc')}
                    aria-label="Reset sort"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Expandable Filter Drawer */}
          {filtersOpen && (
            <div className="explore__filters-panel animate-slideup">
              <div className="explore__filters-grid">
                {/* Genre Select */}
                <div className="form-group">
                  <label className="form-label">Genre</label>
                  <div className="explore__select-wrapper">
                    <select
                      className="form-select"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                    >
                      <option value="">All Genres</option>
                      {GENRES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="explore__select-arrow" />
                  </div>
                </div>

                {/* Release Year */}
                <div className="form-group">
                  <label className="form-label">Release Year</label>
                  <div className="explore__select-wrapper">
                    <select
                      className="form-select"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                    >
                      <option value="">Any Year</option>
                      {YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="explore__select-arrow" />
                  </div>
                </div>

                {/* Minimum Rating */}
                <div className="form-group">
                  <label className="form-label">Minimum Rating</label>
                  <div className="explore__select-wrapper">
                    <select
                      className="form-select"
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                    >
                      {RATINGS.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="explore__select-arrow" />
                  </div>
                </div>

                {/* Sort Criteria */}
                <div className="form-group">
                  <label className="form-label">Sort Order</label>
                  <div className="explore__select-wrapper">
                    <select
                      className="form-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      {SORT_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="explore__select-arrow" />
                  </div>
                </div>
              </div>

              <div className="explore__filters-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    handleSearch({ preventDefault: () => {} });
                    setFiltersOpen(false);
                  }}
                >
                  Apply Filters
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={clearFilters}
                >
                  Reset All
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Movie Results Grid */}
      <section className="container explore__results">
        {/* Results Metadata */}
        {!loading && (
          <div className="explore__stats-bar">
            <span className="explore__results-count">
              Found <strong>{displayMovies.length}</strong> {displayMovies.length === 1 ? 'movie' : 'movies'}
              {totalPages > 1 && !search && ' on this page'}
            </span>
          </div>
        )}

        {loading && page === 1 ? (
          <MovieGridSkeleton count={12} />
        ) : displayMovies.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon-wrap">🔍</div>
            <h3>No movies found matching criteria</h3>
            <p>
              We couldn't find any titles with your current search and filter settings. Try clearing some filters or searching for another keyword.
            </p>
            <button className="btn btn-primary" onClick={clearFilters}>
              <RotateCcw size={16} /> Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="explore__grid">
              {displayMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} size="lg" />
              ))}
            </div>

            {/* Load More Pagination */}
            {page < totalPages && !search.trim() && (
              <div className="explore__load-more">
                <button
                  className="btn btn-outline btn-lg"
                  onClick={() => fetchMovies(page + 1)}
                  disabled={loading}
                >
                  {loading ? 'Fetching More Titles…' : 'Load More Movies'}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
