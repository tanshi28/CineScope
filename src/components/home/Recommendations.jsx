import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { discoverMovies } from '../../services/tmdb';
import { GENRES } from '../../services/config';
import { useApp } from '../../context/AppContext';
import { MovieRowSkeleton } from '../common/LoadingSkeleton';
import MovieCard from '../common/MovieCard';
import './Recommendations.css';

export default function Recommendations() {
  const { preferences, watchlist } = useApp();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reason, setReason] = useState('');
  const rowRef = useRef(null);

  useEffect(() => {
    buildRecommendations();
  }, [preferences, watchlist]);

  const buildRecommendations = async () => {
    setLoading(true);
    try {
      const { favoriteGenres = [], ratedMovies = {} } = preferences;

      // Collect genre signals
      const watchlistGenres = watchlist.flatMap((m) => m.genre_ids || []);

      // Merge genre signals, prefer favorites
      const allGenreIds = [...favoriteGenres, ...watchlistGenres];
      const genreCounts = allGenreIds.reduce((acc, id) => {
        acc[id] = (acc[id] || 0) + 1;
        return acc;
      }, {});
      const topGenres = Object.entries(genreCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([id]) => Number(id));

      const genreForFetch = topGenres[0] || 28; // fallback to Action
      const watchedIds = watchlist.filter((m) => m.status === 'watched').map((m) => m.id);

      const data = await discoverMovies({
        with_genres: genreForFetch,
        sort_by: 'vote_average.desc',
        'vote_count.gte': 100,
        page: Math.ceil(Math.random() * 3),
      });

      const filtered = (data.results || [])
        .filter((m) => !watchedIds.includes(m.id))
        .slice(0, 10);

      setMovies(filtered);

      const genreName = GENRES.find((g) => g.id === genreForFetch)?.name;
      if (favoriteGenres.length > 0 && genreName) {
        setReason(`Recommended because you enjoy ${genreName} films`);
      } else if (watchlist.length > 0 && genreName) {
        setReason(`Curated for you based on your ${genreName} watchlist picks`);
      } else {
        setReason('Personalized recommendations tailored for your taste');
      }
    } catch {
      setMovies([]);
    }
    setLoading(false);
  };

  const handleScroll = (direction) => {
    if (!rowRef.current) return;
    const scrollAmount = rowRef.current.clientWidth * 0.75;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (loading) return <MovieRowSkeleton count={5} title="Recommended For You" />;
  if (!movies.length) return null;

  return (
    <section className="recommendations page-section">
      <div className="container">
        <div className="section-header">
          <div className="recommendations__header-text">
            <h2 className="section-title">
              <span className="recommendations__sparkle-icon">
                <Sparkles size={22} />
              </span>
              <span>Recommended For You</span>
            </h2>
            {reason && (
              <div className="recommendations__reason-pill">
                <span className="recommendations__reason-dot" />
                <span>{reason}</span>
              </div>
            )}
          </div>

          <Link to="/profile" className="section-view-all" title="Manage Favorite Genres">
            <SlidersHorizontal size={14} />
            <span>Customize</span>
          </Link>
        </div>

        {/* Scroll Row with Hover Arrows */}
        <div className="recommendations__track-wrapper">
          <button
            className="recommendations__nav-btn recommendations__nav-btn--left"
            onClick={() => handleScroll('left')}
            aria-label="Scroll recommendations left"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="scroll-row" ref={rowRef}>
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <button
            className="recommendations__nav-btn recommendations__nav-btn--right"
            onClick={() => handleScroll('right')}
            aria-label="Scroll recommendations right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
