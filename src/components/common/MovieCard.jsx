import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Bookmark, BookmarkCheck, Eye, Clock, Film } from 'lucide-react';
import { getPosterUrl } from '../../services/tmdb';
import { useApp } from '../../context/AppContext';
import './MovieCard.css';

const STATUS_ICONS = {
  want:     <Clock size={11} />,
  watching: <Eye size={11} />,
  watched:  <BookmarkCheck size={11} />,
};

const STATUS_LABELS = {
  want:     'Want to Watch',
  watching: 'Watching',
  watched:  'Watched',
};

export default function MovieCard({ movie, size = 'md' }) {
  const navigate = useNavigate();
  const { addMovie, removeMovie, isWatchlisted, watchlist } = useApp();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const inWatchlist = isWatchlisted(movie.id);
  const watchlistItem = watchlist.find((m) => m.id === movie.id);
  const posterUrl = !imgError && movie.poster_path ? getPosterUrl(movie.poster_path) : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const year = movie.release_date ? movie.release_date.substring(0, 4) : '';

  const handleWatchlist = (e) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeMovie(movie.id);
    } else {
      addMovie({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
        genre_ids: movie.genre_ids,
        overview: movie.overview,
      });
    }
  };

  return (
    <div
      className={`movie-card movie-card--${size}`}
      onClick={() => navigate(`/movie/${movie.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/movie/${movie.id}`)}
      aria-label={`${movie.title} (${year || 'N/A'}) movie card`}
    >
      {/* Poster Wrap */}
      <div className="movie-card__poster-wrap">
        {!imgLoaded && !imgError && posterUrl && (
          <div className="skeleton movie-card__skeleton" />
        )}

        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className={`movie-card__poster ${imgLoaded ? 'movie-card__poster--loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
          />
        ) : (
          <div className="movie-card__no-poster">
            <Film size={36} className="movie-card__no-poster-icon" />
            <span className="movie-card__no-poster-title">{movie.title}</span>
          </div>
        )}

        {/* Cinematic Vignette Overlay */}
        <div className="movie-card__overlay">
          {/* Top Quick Actions */}
          <div className="movie-card__top-bar">
            {rating && (
              <div className="movie-card__rating">
                <Star size={11} fill="currentColor" />
                <span>{rating}</span>
              </div>
            )}

            <button
              className={`movie-card__action-btn ${
                inWatchlist ? 'movie-card__action-btn--active' : ''
              }`}
              onClick={handleWatchlist}
              aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
              title={inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </button>
          </div>

          {/* Bottom Card Hover Prompt */}
          <div className="movie-card__hover-view">
            <span>Explore Details →</span>
          </div>
        </div>

        {/* Active Status Badge if Saved in Watchlist */}
        {inWatchlist && watchlistItem?.status && (
          <div className={`movie-card__status-pill movie-card__status-pill--${watchlistItem.status}`}>
            {STATUS_ICONS[watchlistItem.status]}
            <span>{STATUS_LABELS[watchlistItem.status]}</span>
          </div>
        )}
      </div>

      {/* Info Meta */}
      <div className="movie-card__info">
        <h3 className="movie-card__title" title={movie.title}>
          {movie.title}
        </h3>
        <div className="movie-card__meta">
          {year ? <span className="movie-card__year">{year}</span> : <span className="movie-card__year">TBA</span>}
          {rating && (
            <span className="movie-card__score">
              <Star size={11} fill="currentColor" /> {rating}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
