import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Info, Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { getTrending, getBackdropUrl, getMovieDetails, getTrailerKey } from '../../services/tmdb';
import { GENRES } from '../../services/config';
import { useApp } from '../../context/AppContext';
import { HeroSkeleton } from '../common/LoadingSkeleton';
import TrailerModal from '../common/TrailerModal';
import './HeroSection.css';

const SLIDE_INTERVAL = 8000;

export default function HeroSection() {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const { notify } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    getTrending('week')
      .then((data) => {
        setMovies(data.results?.slice(0, 6) || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Slide auto-advance
  useEffect(() => {
    if (!movies.length) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [movies.length, current]);

  const movie = movies[current];

  const getGenreNames = (ids = []) =>
    ids
      .slice(0, 3)
      .map((id) => GENRES.find((g) => g.id === id)?.name)
      .filter(Boolean);

  const handleWatchTrailer = async () => {
    if (!movie || loadingTrailer) return;
    setLoadingTrailer(true);
    try {
      const details = await getMovieDetails(movie.id);
      const key = getTrailerKey(details.videos);
      if (key) {
        setTrailerKey(key);
      } else {
        notify('Trailer not available for this movie.', 'info');
      }
    } catch {
      notify('Could not load trailer at this time.', 'error');
    }
    setLoadingTrailer(false);
  };

  if (loading) return <HeroSkeleton />;
  if (!movie) return null;

  const backdrop = getBackdropUrl(movie.backdrop_path);
  const rating = movie.vote_average?.toFixed(1);
  const genres = getGenreNames(movie.genre_ids);
  const year = movie.release_date?.substring(0, 4);

  return (
    <section className="hero" aria-label="Featured Movie Spotlight">
      {/* Background with Ambient Gradient */}
      <div className="hero__bg-wrap">
        {backdrop && (
          <img
            key={movie.id}
            src={backdrop}
            alt={movie.title}
            className="hero__backdrop"
          />
        )}
        <div className="hero__ambient-glow" />
        <div className="hero__vignette-overlay" />
      </div>

      {/* Main Content Details */}
      <div className="container hero__content">
        <div className="hero__card-text animate-slideup">
          {/* Tag Badges */}
          <div className="hero__meta-badges">
            <span className="badge badge-purple">
              <Sparkles size={12} /> Spotlight
            </span>
            {year && <span className="badge badge-teal">{year}</span>}
            {rating && (
              <span className="hero__rating-badge">
                <Star size={13} fill="currentColor" />
                <strong>{rating}</strong>
                <span>/ 10</span>
              </span>
            )}
            {genres.map((g) => (
              <span key={g} className="badge badge-purple">
                {g}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="hero__title">{movie.title}</h1>

          {/* Overview */}
          {movie.overview && (
            <p className="hero__overview">
              {movie.overview.length > 210
                ? `${movie.overview.substring(0, 210)}…`
                : movie.overview}
            </p>
          )}

          {/* Action Buttons */}
          <div className="hero__action-row">
            <button
              className="btn btn-primary btn-lg hero__btn-play"
              onClick={handleWatchTrailer}
              disabled={loadingTrailer}
            >
              <span className="hero__play-icon-wrap">
                <Play size={18} fill="currentColor" />
              </span>
              <span>{loadingTrailer ? 'Finding Trailer…' : 'Watch Trailer'}</span>
            </button>

            <Link to={`/movie/${movie.id}`} className="btn btn-outline btn-lg hero__btn-explore">
              <Info size={19} />
              <span>Explore Details</span>
            </Link>
          </div>
        </div>

        {/* Carousel Indicators with Progress Bars */}
        <div className="hero__carousel-controls">
          <div className="hero__dots-wrap">
            {movies.map((m, i) => (
              <button
                key={m.id}
                className={`hero__dot-btn ${i === current ? 'hero__dot-btn--active' : ''}`}
                onClick={() => {
                  setCurrent(i);
                  setProgressKey((k) => k + 1);
                }}
                aria-label={`Jump to slide ${i + 1}: ${m.title}`}
              >
                {i === current && (
                  <span
                    key={progressKey}
                    className="hero__dot-progress"
                    style={{ animationDuration: `${SLIDE_INTERVAL}ms` }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Arrow Controls */}
      <button
        className="hero__nav-arrow hero__nav-arrow--left"
        onClick={() => {
          setCurrent((c) => (c - 1 + movies.length) % movies.length);
          setProgressKey((k) => k + 1);
        }}
        aria-label="Previous featured movie"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        className="hero__nav-arrow hero__nav-arrow--right"
        onClick={() => {
          setCurrent((c) => (c + 1) % movies.length);
          setProgressKey((k) => k + 1);
        }}
        aria-label="Next featured movie"
      >
        <ChevronRight size={28} />
      </button>

      {/* Trailer Modal */}
      {trailerKey && (
        <TrailerModal
          trailerKey={trailerKey}
          title={movie.title}
          onClose={() => setTrailerKey(null)}
        />
      )}
    </section>
  );
}
