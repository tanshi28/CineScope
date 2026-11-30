import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Star, Clock, Calendar, Bookmark, BookmarkCheck,
  Play, ChevronLeft, Users, Award, MessageSquarePlus, Sparkles, Ticket,
} from 'lucide-react';
import {
  getMovieDetails,
  getPosterUrl,
  getBackdropUrl,
  getProfileUrl,
  getTrailerKey,
  formatRuntime,
  formatDate,
} from '../services/tmdb';
import { useApp } from '../context/AppContext';
import ReviewSection from '../components/movie/ReviewSection';
import { DetailSkeleton } from '../components/common/LoadingSkeleton';
import MovieCard from '../components/common/MovieCard';
import TrailerModal from '../components/common/TrailerModal';
import MovieTicketModal from '../components/common/MovieTicketModal';
import './MovieDetail.css';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    addMovie,
    removeMovie,
    isWatchlisted,
    updateMovieStatus,
    watchlist,
    rateMovieCtx,
    preferences,
    user,
    notify,
  } = useApp();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [openReviewTrigger, setOpenReviewTrigger] = useState(0);

  const inWatchlist = isWatchlisted(Number(id));
  const watchlistItem = watchlist.find((m) => m.id === Number(id));

  useEffect(() => {
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    getMovieDetails(id)
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (preferences.ratedMovies?.[id]) {
      setUserRating(preferences.ratedMovies[id]);
    } else {
      setUserRating(0);
    }
  }, [id, preferences]);

  if (loading) {
    return (
      <main className="page">
        <DetailSkeleton />
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state__icon-wrap">⚠️</div>
            <h3>Unable to load movie details</h3>
            <p>{error}</p>
            <button className="btn btn-outline" onClick={() => navigate(-1)}>
              <ChevronLeft size={16} /> Go Back
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!movie) return null;

  const backdrop = getBackdropUrl(movie.backdrop_path);
  const poster = getPosterUrl(movie.poster_path);
  const trailer = getTrailerKey(movie.videos);
  const director = movie.credits?.crew?.find((p) => p.job === 'Director');
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 8) || [];
  const genres = movie.genres || [];
  const rating = movie.vote_average?.toFixed(1);

  const handleWatchlistToggle = () => {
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
        genre_ids: genres.map((g) => g.id),
        overview: movie.overview,
      });
    }
  };

  const handleRate = (r) => {
    if (!user) {
      notify('Please sign in to rate movies.', 'info');
      return;
    }
    setUserRating(r);
    rateMovieCtx(String(movie.id), r);
    notify(`You rated "${movie.title}" ${r}/5 Stars! ⭐`);
  };

  const handleWriteReviewClick = () => {
    setOpenReviewTrigger((c) => c + 1);
    document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="movie-detail-page">
      {/* Ambient Blurred Backdrop */}
      <div className="detail__backdrop-wrap">
        {backdrop && <img src={backdrop} alt="" className="detail__backdrop-img" />}
        <div className="detail__backdrop-vignette" />
      </div>

      <div className="container">
        {/* Back navigation */}
        <button className="detail__back-btn btn btn-ghost btn-sm" onClick={() => navigate(-1)}>
          <ChevronLeft size={18} /> Back
        </button>

        {/* Hero Card Section */}
        <div className="detail__hero-grid">
          {/* Movie Poster */}
          <div className="detail__poster-col">
            <div className="detail__poster-card">
              {poster ? (
                <img src={poster} alt={movie.title} className="detail__poster-img" />
              ) : (
                <div className="detail__poster-placeholder">
                  <span>🎬</span>
                  <p>{movie.title}</p>
                </div>
              )}
            </div>
          </div>

          {/* Details Column */}
          <div className="detail__info-col animate-slideup">
            {/* Title & Tagline */}
            <div className="detail__header-group">
              <h1 className="detail__title">{movie.title}</h1>
              {movie.tagline && <p className="detail__tagline">"{movie.tagline}"</p>}
            </div>

            {/* Quick Meta Badges */}
            <div className="detail__meta-badges">
              {rating && (
                <div className="detail__rating-card">
                  <Star size={16} fill="currentColor" />
                  <span className="detail__rating-val">{rating}</span>
                  <span className="detail__rating-max">/10</span>
                  <span className="detail__rating-count">
                    ({movie.vote_count?.toLocaleString()} votes)
                  </span>
                </div>
              )}

              {movie.runtime > 0 && (
                <span className="badge badge-purple">
                  <Clock size={14} /> {formatRuntime(movie.runtime)}
                </span>
              )}

              {movie.release_date && (
                <span className="badge badge-teal">
                  <Calendar size={14} /> {formatDate(movie.release_date)}
                </span>
              )}

              {director && (
                <span className="badge badge-gold">
                  <Award size={14} /> Dir: {director.name}
                </span>
              )}
            </div>

            {/* Genres */}
            <div className="detail__genres-row">
              {genres.map((g) => (
                <span key={g.id} className="detail__genre-chip">
                  {g.name}
                </span>
              ))}
            </div>

            {/* Overview Synopsis */}
            {movie.overview && (
              <div className="detail__overview-block">
                <h3 className="detail__section-heading">Overview</h3>
                <p className="detail__overview-text">{movie.overview}</p>
              </div>
            )}

            {/* Interactive User Rating */}
            <div className="detail__rating-box">
              <span className="detail__rating-box-label">Your Rating:</span>
              <div className="detail__stars-picker">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    className={`detail__star-btn ${
                      (hoverRating || userRating) >= s ? 'detail__star-btn--filled' : ''
                    }`}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => handleRate(s)}
                    aria-label={`Rate ${s} out of 5 stars`}
                  >
                    ★
                  </button>
                ))}
              </div>
              {userRating > 0 && (
                <span className="detail__user-rating-score">{userRating} / 5 Stars</span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="detail__action-buttons">
              {trailer && (
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => setTrailerOpen(true)}
                >
                  <Play size={18} fill="currentColor" /> Watch Trailer
                </button>
              )}

              <button
                className={`btn ${
                  inWatchlist ? 'btn-primary' : 'btn-outline'
                } btn-lg detail__watchlist-btn`}
                onClick={handleWatchlistToggle}
              >
                {inWatchlist ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
              </button>

              <button
                className="btn btn-ghost btn-lg detail__review-btn"
                onClick={handleWriteReviewClick}
              >
                <MessageSquarePlus size={19} />
                <span>Write a Review</span>
              </button>

              <button
                className="btn btn-outline btn-lg detail__ticket-btn"
                onClick={() => setTicketOpen(true)}
                title="Generate Souvenir Pass via HTML5 Canvas API"
              >
                <Ticket size={19} />
                <span>VIP Cinema Pass</span>
              </button>
            </div>

            {/* Watchlist Status Switcher */}
            {inWatchlist && (
              <div className="detail__status-box">
                <span className="detail__status-box-title">Watchlist Status:</span>
                <div className="detail__status-pills">
                  {[
                    { key: 'want', label: '🔖 Want to Watch' },
                    { key: 'watching', label: '👁️ Watching' },
                    { key: 'watched', label: '✅ Watched' },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      className={`detail__status-pill-btn ${
                        watchlistItem?.status === key
                          ? `detail__status-pill-btn--${key}-active`
                          : ''
                      }`}
                      onClick={() => updateMovieStatus(movie.id, key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cast Section */}
        {cast.length > 0 && (
          <section className="detail__section detail__cast-section">
            <h2 className="section-title">
              <Users size={22} />
              <span>Top Cast</span>
            </h2>
            <div className="scroll-row detail__cast-scroll">
              {cast.map((person) => (
                <div key={person.id} className="cast-card">
                  <div className="cast-card__avatar-wrap">
                    {person.profile_path ? (
                      <img
                        src={getProfileUrl(person.profile_path)}
                        alt={person.name}
                        className="cast-card__img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="cast-card__placeholder">👤</div>
                    )}
                  </div>
                  <p className="cast-card__name">{person.name}</p>
                  <p className="cast-card__character">{person.character || 'Role'}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Reviews Section */}
        <section className="detail__section" id="reviews-section">
          <ReviewSection
            movieId={movie.id}
            movieTitle={movie.title}
            forceOpenForm={openReviewTrigger}
          />
        </section>

        {/* Similar Recommendations */}
        {similar.length > 0 && (
          <section className="detail__section detail__similar-section">
            <div className="section-header">
              <h2 className="section-title">
                <span>🎬</span>
                <span>You Might Also Like</span>
              </h2>
            </div>
            <div className="scroll-row">
              {similar.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Trailer Modal */}
      {trailerOpen && trailer && (
        <TrailerModal
          trailerKey={trailer}
          title={movie.title}
          onClose={() => setTrailerOpen(false)}
        />
      )}

      {/* HTML5 Canvas VIP Ticket Modal (HTML5.pptx slide 24-27) */}
      {ticketOpen && (
        <MovieTicketModal
          movie={movie}
          onClose={() => setTicketOpen(false)}
        />
      )}
    </main>
  );
}
