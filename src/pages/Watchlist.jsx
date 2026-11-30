import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Star, Trash2, Eye, Clock, BookmarkCheck, ArrowRight,
  Bookmark, LayoutGrid, List, Sparkles, Move,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getPosterUrl } from '../services/tmdb';
import MovieCard from '../components/common/MovieCard';
import './Watchlist.css';

const STATUS_OPTIONS = [
  { value: 'all',      label: 'All Movies' },
  { value: 'want',     label: '🔖 Want to Watch' },
  { value: 'watching', label: '👁️ Watching' },
  { value: 'watched',  label: '✅ Watched' },
];

export default function Watchlist() {
  const { watchlist, removeMovie, updateMovieStatus, notify } = useApp();
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'grid' or 'list'
  const [dragOverTab, setDragOverTab] = useState(null);
  const navigate = useNavigate();

  const filtered =
    filter === 'all'
      ? watchlist
      : watchlist.filter((m) => m.status === filter);

  const counts = {
    all:      watchlist.length,
    want:     watchlist.filter((m) => m.status === 'want').length,
    watching: watchlist.filter((m) => m.status === 'watching').length,
    watched:  watchlist.filter((m) => m.status === 'watched').length,
  };

  // HTML5 Drag and Drop Event Handlers (as taught in Lec4_JS.pptx slide 143-145)
  const handleDragStart = (e, movie) => {
    e.dataTransfer.setData('text/plain', String(movie.id));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleTabDragOver = (e, tabValue) => {
    e.preventDefault();
    if (tabValue === 'all') return;
    e.dataTransfer.dropEffect = 'move';
    setDragOverTab(tabValue);
  };

  const handleTabDragLeave = () => {
    setDragOverTab(null);
  };

  const handleTabDrop = (e, tabValue) => {
    e.preventDefault();
    setDragOverTab(null);
    if (tabValue === 'all') return;

    const movieId = Number(e.dataTransfer.getData('text/plain'));
    if (!movieId) return;

    const targetMovie = watchlist.find((m) => m.id === movieId);
    if (targetMovie && targetMovie.status !== tabValue) {
      updateMovieStatus(movieId, tabValue);
      const label = tabValue === 'want' ? 'Want to Watch' : tabValue === 'watching' ? 'Watching' : 'Watched';
      notify(`Moved "${targetMovie.title}" to ${label}! 🎬`);
    }
  };

  return (
    <main className="page watchlist-page">
      <div className="container">
        {/* Header Section */}
        <header className="watchlist__header">
          <div>
            <div className="watchlist__badge">
              <Sparkles size={13} />
              <span>Personal Vault</span>
            </div>
            <h1 className="watchlist__title">My Watchlist</h1>
            <p className="watchlist__subtitle">
              You have <strong>{watchlist.length}</strong> {watchlist.length === 1 ? 'title' : 'titles'} curated in your personal cinema queue.
            </p>
          </div>

          <div className="watchlist__header-actions">
            {/* View Mode Toggle */}
            <div className="watchlist__view-toggle" role="group" aria-label="View layout switch">
              <button
                className={`watchlist__view-btn ${viewMode === 'list' ? 'watchlist__view-btn--active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List View"
                aria-label="Switch to list view"
              >
                <List size={17} />
              </button>
              <button
                className={`watchlist__view-btn ${viewMode === 'grid' ? 'watchlist__view-btn--active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
                aria-label="Switch to grid view"
              >
                <LayoutGrid size={17} />
              </button>
            </div>

            <Link to="/explore" className="btn btn-primary">
              <Bookmark size={16} /> Explore Movies
            </Link>
          </div>
        </header>

        {/* HTML5 Drag & Drop Target Status Tabs */}
        <div className="watchlist__tabs-wrapper">
          <div className="watchlist__tabs-bar" role="tablist">
            {STATUS_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                className={`watchlist__tab ${filter === value ? 'watchlist__tab--active' : ''} ${
                  dragOverTab === value ? 'watchlist__tab--drag-over' : ''
                }`}
                onClick={() => setFilter(value)}
                onDragOver={(e) => handleTabDragOver(e, value)}
                onDragLeave={handleTabDragLeave}
                onDrop={(e) => handleTabDrop(e, value)}
                title={value !== 'all' ? 'Drag a card and drop here to change status' : ''}
              >
                <span>{label}</span>
                <span className="watchlist__tab-count">{counts[value]}</span>
              </button>
            ))}
          </div>

          <p className="watchlist__dnd-hint">
            <Move size={13} />
            <span>Tip: Drag any movie card and drop it onto a status tab above (HTML5 Drag & Drop API).</span>
          </p>
        </div>

        {/* Watchlist Content */}
        {watchlist.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon-wrap">🍿</div>
            <h3>Your Watchlist is empty</h3>
            <p>
              Save films you want to watch, track what you're currently streaming, and build a library of completed masterpieces.
            </p>
            <Link to="/explore" className="btn btn-primary btn-lg">
              Explore Trending Movies <ArrowRight size={18} />
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon-wrap">📂</div>
            <h3>No movies in this category</h3>
            <p>
              You haven't marked any films as "{STATUS_OPTIONS.find((s) => s.value === filter)?.label}" yet.
            </p>
            <button className="btn btn-outline" onClick={() => setFilter('all')}>
              Show All {watchlist.length} Saved Movies
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="watchlist__grid-view animate-fadein">
            {filtered.map((movie) => (
              <div
                key={movie.id}
                draggable
                onDragStart={(e) => handleDragStart(e, movie)}
                className="watchlist__drag-wrapper"
              >
                <MovieCard movie={movie} size="lg" />
              </div>
            ))}
          </div>
        ) : (
          <section className="watchlist__list-view animate-fadein" aria-label="Watchlist list view">
            {filtered.map((movie) => (
              <WatchlistRowItem
                key={movie.id}
                movie={movie}
                onRemove={removeMovie}
                onStatusChange={updateMovieStatus}
                onClick={() => navigate(`/movie/${movie.id}`)}
                onDragStart={(e) => handleDragStart(e, movie)}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

function WatchlistRowItem({ movie, onRemove, onStatusChange, onClick, onDragStart }) {
  const [imgError, setImgError] = useState(false);
  const poster = !imgError && movie.poster_path ? getPosterUrl(movie.poster_path) : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const year = movie.release_date ? movie.release_date.substring(0, 4) : '';

  return (
    <article
      className="wl-row-card"
      draggable
      onDragStart={onDragStart}
      aria-label={`${movie.title} watchlist item`}
    >
      {/* Poster Figure */}
      <figure
        className="wl-row-card__poster"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
      >
        {poster ? (
          <img src={poster} alt={movie.title} onError={() => setImgError(true)} loading="lazy" />
        ) : (
          <div className="wl-row-card__no-poster">🎬</div>
        )}
        {rating && (
          <div className="wl-row-card__rating">
            <Star size={10} fill="currentColor" /> {rating}
          </div>
        )}
      </figure>

      {/* Main Content Body */}
      <div className="wl-row-card__body">
        <header className="wl-row-card__top">
          <div>
            <h3 className="wl-row-card__title" onClick={onClick}>
              <cite>{movie.title}</cite>
            </h3>
            {year && (
              <time className="wl-row-card__year" dateTime={movie.release_date}>
                {year}
              </time>
            )}
          </div>

          <button
            className="btn btn-ghost btn-sm wl-row-card__delete-btn"
            onClick={() => onRemove(movie.id)}
            title="Remove from watchlist"
            aria-label="Remove movie"
          >
            <Trash2 size={15} />
          </button>
        </header>

        {movie.overview && (
          <p className="wl-row-card__overview">
            {movie.overview.length > 170
              ? `${movie.overview.substring(0, 170)}…`
              : movie.overview}
          </p>
        )}

        {/* Footer Meta & Status Pill Selector */}
        <footer className="wl-row-card__footer">
          <div className="wl-row-card__status-group">
            <span className="wl-row-card__status-title">Status:</span>
            <div className="wl-row-card__chips">
              {[
                { key: 'want', label: 'Want to Watch' },
                { key: 'watching', label: 'Watching' },
                { key: 'watched', label: 'Watched' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  className={`wl-row-card__chip ${
                    movie.status === key ? `wl-row-card__chip--${key}-active` : ''
                  }`}
                  onClick={() => onStatusChange(movie.id, key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {movie.addedAt && (
            <time className="wl-row-card__added-date" dateTime={movie.addedAt}>
              Added {new Date(movie.addedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          )}
        </footer>
      </div>
    </article>
  );
}
