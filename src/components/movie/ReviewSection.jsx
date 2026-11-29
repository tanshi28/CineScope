import React, { useState, useEffect } from 'react';
import { Star, Edit2, Trash2, MessageSquarePlus, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './ReviewSection.css';

const STARS = [1, 2, 3, 4, 5];

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-picker">
      {STARS.map((s) => (
        <button
          key={s}
          type="button"
          className={`star-picker__star ${(hover || value) >= s ? 'star-picker__star--active' : ''}`}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(s)}
          aria-label={`${s} stars`}
        >
          ★
        </button>
      ))}
      <span className="star-picker__label">{value > 0 ? `${value} / 5 Stars` : 'Select rating'}</span>
    </div>
  );
}

function ReviewForm({ movieId, movieTitle, onSubmit, initial, onCancel }) {
  const { user } = useApp();
  const [form, setForm] = useState({
    username: initial?.username || user?.name || '',
    rating: initial?.rating || 0,
    title: initial?.title || '',
    body: initial?.body || '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = 'Please provide your name or username.';
    if (!form.rating) e.rating = 'Please click to rate between 1 and 5 stars.';
    if (!form.title.trim()) e.title = 'Review headline is required.';
    if (form.body.trim().length < 10) e.body = 'Write at least 10 characters for your thoughts.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ ...form, movieId: String(movieId), movieTitle });
    if (!initial) {
      setForm({ username: user?.name || '', rating: 0, title: '', body: '' });
    }
  };

  return (
    <form className="review-form animate-slideup" onSubmit={handleSubmit} noValidate>
      <div className="review-form__header">
        <h3 className="review-form__heading">
          {initial ? '✏️ Edit Your Review' : '✍️ Write a Review'}
        </h3>
        <p className="review-form__sub">
          Share your honest perspective on <strong>{movieTitle}</strong> with fellow cinephiles.
        </p>
      </div>

      <div className="review-form__grid">
        <div className="form-group">
          <label className="form-label">
            Your Name <span className="required">*</span>
          </label>
          <input
            className={`form-input ${errors.username ? 'form-input--error' : ''}`}
            placeholder="e.g. Alex Mercer"
            value={form.username}
            onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
            required
          />
          {errors.username && (
            <p className="form-error">
              <AlertCircle size={13} /> {errors.username}
            </p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            Your Star Rating <span className="required">*</span>
          </label>
          <StarPicker value={form.rating} onChange={(r) => setForm((f) => ({ ...f, rating: r }))} />
          {errors.rating && (
            <p className="form-error">
              <AlertCircle size={13} /> {errors.rating}
            </p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">
          Review Headline <span className="required">*</span>
        </label>
        <input
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          placeholder="Sum up your reaction in one compelling sentence…"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
        />
        {errors.title && (
          <p className="form-error">
            <AlertCircle size={13} /> {errors.title}
          </p>
        )}
      </div>

      <div className="form-group">
        <div className="review-form__label-row">
          <label className="form-label">
            Review Description <span className="required">*</span>
          </label>
          <span className="review-form__char-count">{form.body.length} characters</span>
        </div>
        <textarea
          className={`form-textarea ${errors.body ? 'form-input--error' : ''}`}
          placeholder="Discuss the direction, performances, pacing, cinematography, and who would enjoy this movie…"
          value={form.body}
          onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
          rows={5}
          required
        />
        {errors.body && (
          <p className="form-error">
            <AlertCircle size={13} /> {errors.body}
          </p>
        )}
      </div>

      <div className="review-form__actions">
        <button type="submit" className="btn btn-primary">
          <Check size={16} /> {initial ? 'Save Updates' : 'Publish Review'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

function ReviewCard({ review, onEdit, onDelete, currentUser }) {
  const isOwn =
    currentUser &&
    (currentUser.name === review.username || currentUser.email === review.email);

  const date = new Date(review.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const updated = review.updatedAt
    ? new Date(review.updatedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div className="review-card animate-fadein">
      <div className="review-card__header">
        <div className="review-card__author">
          <div className="review-card__avatar">
            {review.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="review-card__name-row">
              <span className="review-card__author-name">{review.username}</span>
              {isOwn && <span className="badge badge-purple review-card__you-badge">You</span>}
            </div>
            <span className="review-card__date">
              {date}
              {updated && ` · Edited ${updated}`}
            </span>
          </div>
        </div>

        <div className="review-card__rating-pill">
          <Star size={13} fill="currentColor" />
          <span>{review.rating} / 5</span>
        </div>
      </div>

      <h4 className="review-card__title">{review.title}</h4>
      <p className="review-card__body">{review.body}</p>

      {isOwn && (
        <div className="review-card__actions">
          <button className="btn btn-ghost btn-sm" onClick={() => onEdit(review)}>
            <Edit2 size={13} /> Edit
          </button>
          <button className="btn btn-danger btn-sm" onClick={() => onDelete(review.id)}>
            <Trash2 size={13} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default function ReviewSection({ movieId, movieTitle, forceOpenForm }) {
  const { user, submitReview, editReview, removeReview, getMovieReviewsCtx, notify } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  useEffect(() => {
    if (forceOpenForm > 0) {
      if (!user) {
        notify('Please sign in to write a review.', 'info');
      } else {
        setShowForm(true);
      }
    }
  }, [forceOpenForm, user, notify]);

  const reviews = getMovieReviewsCtx(movieId);

  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  // Breakdown counts for 5..1 stars
  const counts = [5, 4, 3, 2, 1].map((s) => ({
    stars: s,
    count: reviews.filter((r) => r.rating === s).length,
    pct: reviews.length ? Math.round((reviews.filter((r) => r.rating === s).length / reviews.length) * 100) : 0,
  }));

  const handleSubmit = (data) => {
    submitReview(data);
    setShowForm(false);
  };

  const handleEdit = (data) => {
    editReview(editTarget.id, data);
    setEditTarget(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      removeReview(id);
    }
  };

  return (
    <div className="review-section">
      <div className="review-section__top-bar">
        <div>
          <h2 className="section-title">
            <span>💬</span>
            <span>Audience Reviews</span>
          </h2>
          <p className="review-section__sub">
            Community ratings and critiques from CineScope members.
          </p>
        </div>

        {!showForm && !editTarget && (
          <button
            className="btn btn-primary"
            onClick={() => {
              if (!user) {
                notify('Please sign in to write a review.', 'info');
              } else {
                setShowForm(true);
              }
            }}
          >
            <MessageSquarePlus size={18} /> Write Review
          </button>
        )}
      </div>

      {/* Rating Breakdown Scorecard if reviews exist */}
      {reviews.length > 0 && (
        <div className="review-breakdown">
          <div className="review-breakdown__score-box">
            <span className="review-breakdown__score">{avg}</span>
            <div className="review-breakdown__stars">
              {'★'.repeat(Math.round(Number(avg)))}
              {'☆'.repeat(5 - Math.round(Number(avg)))}
            </div>
            <span className="review-breakdown__total">
              Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          <div className="review-breakdown__bars">
            {counts.map(({ stars, count, pct }) => (
              <div key={stars} className="review-breakdown__row">
                <span className="review-breakdown__row-label">{stars}★</span>
                <div className="review-breakdown__bar-track">
                  <div
                    className="review-breakdown__bar-fill"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="review-breakdown__row-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Review Form */}
      {showForm && !editTarget && (
        <ReviewForm
          movieId={movieId}
          movieTitle={movieTitle}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Edit Form */}
      {editTarget && (
        <ReviewForm
          movieId={movieId}
          movieTitle={movieTitle}
          initial={editTarget}
          onSubmit={handleEdit}
          onCancel={() => setEditTarget(null)}
        />
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="review-section__empty-box">
          <div className="review-section__empty-icon">🍿</div>
          <div className="review-section__empty-text">
            <h4>No reviews yet for {movieTitle}</h4>
            <p>
              Be the very first viewer to post your thoughts, impressions, and rating for this movie!
            </p>
          </div>
          {!showForm && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => {
                if (!user) {
                  notify('Please sign in to write a review.', 'info');
                } else {
                  setShowForm(true);
                }
              }}
            >
              Write the First Review
            </button>
          )}
        </div>
      ) : (
        <div className="review-section__list">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onEdit={setEditTarget}
              onDelete={handleDelete}
              currentUser={user}
            />
          ))}
        </div>
      )}
    </div>
  );
}
