import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Bookmark, Star, LogOut, ChevronRight,
  Sparkles, CheckCircle2, Film, MessageSquare,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GENRES, GENRE_ICONS } from '../services/config';
import './Profile.css';

export default function Profile() {
  const { user, logout, watchlist, reviews, preferences, toggleGenre } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const userReviews = reviews.filter((r) => r.username === user?.name);
  const totalRatings = Object.keys(preferences.ratedMovies || {}).length;
  const favGenres = (preferences.favoriteGenres || [])
    .map((id) => GENRES.find((g) => g.id === id))
    .filter(Boolean);

  const watched = watchlist.filter((m) => m.status === 'watched').length;
  const watching = watchlist.filter((m) => m.status === 'watching').length;
  const want = watchlist.filter((m) => m.status === 'want').length;

  return (
    <main className="page profile-page">
      <div className="container">
        {/* Profile Hero Card */}
        <div className="profile__hero-card">
          <div className="profile__avatar-container">
            <div className="profile__avatar">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <span className="profile__avatar-badge" title="CineScope Member">
              <Sparkles size={14} />
            </span>
          </div>

          <div className="profile__info">
            <div className="profile__name-row">
              <h1 className="profile__name">{user?.name}</h1>
              <span className="badge badge-purple">Film Enthusiast</span>
            </div>
            <p className="profile__email">{user?.email}</p>
            <p className="profile__joined">
              Member since{' '}
              {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
              })}
            </p>
          </div>

          <button className="btn btn-danger btn-sm profile__logout-btn" onClick={logout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>

        {/* Metric Stat Cards */}
        <div className="profile__stats-grid">
          {[
            {
              label: 'Saved to Watchlist',
              value: watchlist.length,
              icon: <Bookmark size={22} />,
              color: 'var(--accent-purple)',
              link: '/watchlist',
            },
            {
              label: 'Movies Watched',
              value: watched,
              icon: <CheckCircle2 size={22} />,
              color: 'var(--accent-emerald)',
            },
            {
              label: 'Reviews Written',
              value: userReviews.length,
              icon: <MessageSquare size={22} />,
              color: 'var(--accent-teal)',
            },
            {
              label: 'Movies Rated',
              value: totalRatings,
              icon: <Star size={22} />,
              color: 'var(--accent-gold)',
            },
          ].map(({ label, value, icon, color, link }) => (
            <div
              key={label}
              className="profile__stat-card"
              style={{ '--stat-glow': color }}
            >
              <div className="profile__stat-icon" style={{ color }}>
                {icon}
              </div>
              <div className="profile__stat-value">{value}</div>
              <div className="profile__stat-label">{label}</div>
              {link && (
                <Link to={link} className="profile__stat-arrow" aria-label="Go to watchlist">
                  <ChevronRight size={16} />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="profile__tabs-nav">
          {[
            { id: 'overview',  label: 'Overview' },
            { id: 'genres',    label: `Favorite Genres (${favGenres.length})` },
            { id: 'reviews',   label: `My Reviews (${userReviews.length})` },
            { id: 'watchlist', label: `Watchlist Gallery (${watchlist.length})` },
          ].map(({ id, label }) => (
            <button
              key={id}
              className={`profile__tab-btn ${activeTab === id ? 'profile__tab-btn--active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="profile__tab-content animate-fadein">
            {/* Watchlist Breakdown */}
            <div className="profile__section-box">
              <h2 className="section-title">
                <span>📊</span>
                <span>Watchlist Breakdown</span>
              </h2>
              <div className="profile__wl-bars">
                {[
                  { label: 'Want to Watch', count: want, color: 'var(--accent-purple)' },
                  { label: 'Currently Watching', count: watching, color: 'var(--accent-teal)' },
                  { label: 'Completed / Watched', count: watched, color: 'var(--accent-emerald)' },
                ].map(({ label, count, color }) => (
                  <div key={label} className="profile__wl-bar-row">
                    <div className="profile__wl-bar-header">
                      <span className="profile__wl-bar-label">{label}</span>
                      <span className="profile__wl-bar-count">
                        {count} {count === 1 ? 'film' : 'films'}
                      </span>
                    </div>
                    <div className="profile__wl-bar-track">
                      <div
                        className="profile__wl-bar-fill"
                        style={{
                          width: `${watchlist.length ? (count / watchlist.length) * 100 : 0}%`,
                          background: color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Favorite Genres Preview */}
            <div className="profile__section-box">
              <div className="section-header">
                <h2 className="section-title">
                  <span>🎭</span>
                  <span>Favorite Genres</span>
                </h2>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setActiveTab('genres')}
                >
                  Edit Favorites
                </button>
              </div>

              {favGenres.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state__icon-wrap">🎭</div>
                  <h3>No favorite genres selected</h3>
                  <p>
                    Pick your preferred genres so our recommendation engine can curate custom suggestions for you!
                  </p>
                  <button className="btn btn-primary" onClick={() => setActiveTab('genres')}>
                    Choose Favorite Genres
                  </button>
                </div>
              ) : (
                <div className="profile__genres-pills-row">
                  {favGenres.map((g) => (
                    <span key={g.id} className="badge badge-purple profile__genre-pill">
                      <span>{GENRE_ICONS[g.id]}</span>
                      <span>{g.name}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Genres Interactive Selector */}
        {activeTab === 'genres' && (
          <div className="profile__tab-content animate-fadein">
            <div className="profile__section-box">
              <h2 className="section-title">
                <span>🎭</span>
                <span>Select Your Favorite Genres</span>
              </h2>
              <p className="profile__hint-text">
                Click any genre chip to add or remove it from your taste profile. This directly tunes your personalized recommendations on the homepage!
              </p>

              <div className="profile__genre-selector-grid">
                {GENRES.map((g) => {
                  const isFav = preferences.favoriteGenres?.includes(g.id);
                  return (
                    <button
                      key={g.id}
                      className={`profile__genre-chip ${
                        isFav ? 'profile__genre-chip--active' : ''
                      }`}
                      onClick={() => toggleGenre(g.id)}
                    >
                      <span className="profile__genre-chip-icon">
                        {GENRE_ICONS[g.id] || '🎬'}
                      </span>
                      <span className="profile__genre-chip-name">{g.name}</span>
                      <span className="profile__genre-chip-check">
                        {isFav ? '✓ Active' : '+ Add'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="profile__tab-content animate-fadein">
            {userReviews.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon-wrap">✍️</div>
                <h3>You haven't written any reviews yet</h3>
                <p>
                  Share your impressions and critiques on films you've seen to build your critic portfolio.
                </p>
                <Link to="/explore" className="btn btn-primary">
                  Find Movies to Review
                </Link>
              </div>
            ) : (
              <div className="profile__reviews-list">
                {userReviews.map((r) => (
                  <div key={r.id} className="profile__review-card">
                    <div className="profile__review-header">
                      <Link to={`/movie/${r.movieId}`} className="profile__review-film-link">
                        <Film size={15} /> {r.movieTitle}
                      </Link>
                      <div className="profile__review-stars">
                        {'★'.repeat(r.rating)}
                        {'☆'.repeat(5 - r.rating)}
                      </div>
                    </div>
                    <h4 className="profile__review-title">{r.title}</h4>
                    <p className="profile__review-body">{r.body}</p>
                    <span className="profile__review-date">
                      Published{' '}
                      {new Date(r.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Watchlist Preview Gallery */}
        {activeTab === 'watchlist' && (
          <div className="profile__tab-content animate-fadein">
            {watchlist.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon-wrap">🍿</div>
                <h3>Your watchlist is empty</h3>
                <p>Add films to your queue to track what you've seen and what to stream next.</p>
                <Link to="/explore" className="btn btn-primary">
                  Explore Movies
                </Link>
              </div>
            ) : (
              <div>
                <div className="profile__gallery-grid">
                  {watchlist.map((m) => (
                    <Link key={m.id} to={`/movie/${m.id}`} className="profile__gallery-thumb">
                      {m.poster_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w300${m.poster_path}`}
                          alt={m.title}
                          className="profile__gallery-img"
                          loading="lazy"
                        />
                      ) : (
                        <div className="profile__gallery-placeholder">🎬</div>
                      )}
                      <span className="profile__gallery-title">{m.title}</span>
                    </Link>
                  ))}
                </div>

                <div className="profile__gallery-footer">
                  <Link to="/watchlist" className="btn btn-outline">
                    Open Watchlist Manager →
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
