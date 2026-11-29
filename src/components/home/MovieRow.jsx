import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, AlertCircle, RefreshCw } from 'lucide-react';
import MovieCard from '../common/MovieCard';
import { MovieRowSkeleton } from '../common/LoadingSkeleton';
import './MovieRow.css';

export default function MovieRow({ title, emoji = '🎬', fetchFn, viewAllLink }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const rowRef = useRef(null);

  const loadMovies = () => {
    setLoading(true);
    setError(null);
    fetchFn()
      .then((data) => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const handleScroll = (direction) => {
    if (!rowRef.current) return;
    const scrollAmount = rowRef.current.clientWidth * 0.75;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (loading) {
    return <MovieRowSkeleton count={6} />;
  }

  if (error) {
    return (
      <section className="movie-row page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span>{emoji}</span> {title}
            </h2>
          </div>
          <div className="movie-row__error-box">
            <AlertCircle size={24} className="movie-row__error-icon" />
            <div className="movie-row__error-text">
              <p className="movie-row__error-title">Couldn't load movies</p>
              <p className="movie-row__error-desc">{error}</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={loadMovies}>
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (movies.length === 0) return null;

  return (
    <section className="movie-row page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="movie-row__emoji">{emoji}</span>
            <span>{title}</span>
          </h2>
          {viewAllLink && (
            <Link to={viewAllLink} className="section-view-all">
              <span>Explore All</span>
              <span>→</span>
            </Link>
          )}
        </div>

        {/* Scroll Container with Hover Arrows */}
        <div className="movie-row__track-wrapper">
          <button
            className="movie-row__nav-btn movie-row__nav-btn--left"
            onClick={() => handleScroll('left')}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="scroll-row movie-row__scroll" ref={rowRef}>
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <button
            className="movie-row__nav-btn movie-row__nav-btn--right"
            onClick={() => handleScroll('right')}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
