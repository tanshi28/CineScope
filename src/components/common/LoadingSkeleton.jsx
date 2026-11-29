import React from 'react';
import './LoadingSkeleton.css';

export function MovieCardSkeleton({ size = 'md' }) {
  return (
    <div className={`skeleton-card skeleton-card--${size}`}>
      <div className="skeleton skeleton-card__poster" />
      <div className="skeleton-card__info">
        <div className="skeleton skeleton-card__line skeleton-card__line--title" />
        <div className="skeleton-card__meta">
          <div className="skeleton skeleton-card__line skeleton-card__line--short" />
          <div className="skeleton skeleton-card__line skeleton-card__line--tag" />
        </div>
      </div>
    </div>
  );
}

export function MovieRowSkeleton({ count = 6, title = 'Loading collection' }) {
  return (
    <section className="skeleton-row-section page-section">
      <div className="container">
        <div className="skeleton-row__header">
          <div className="skeleton skeleton-row__title" />
          <div className="skeleton skeleton-row__btn" />
        </div>
        <div className="scroll-row">
          {Array.from({ length: count }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function MovieGridSkeleton({ count = 12 }) {
  return (
    <div className="explore__grid">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} size="lg" />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="hero-skeleton">
      <div className="skeleton hero-skeleton__backdrop" />
      <div className="container hero-skeleton__content">
        <div className="hero-skeleton__meta">
          <div className="skeleton skeleton--pill" />
          <div className="skeleton skeleton--pill" />
          <div className="skeleton skeleton--pill" />
        </div>
        <div className="skeleton hero-skeleton__title" />
        <div className="skeleton hero-skeleton__desc" />
        <div className="skeleton hero-skeleton__desc hero-skeleton__desc--short" />
        <div className="hero-skeleton__actions">
          <div className="skeleton hero-skeleton__btn" />
          <div className="skeleton hero-skeleton__btn hero-skeleton__btn--alt" />
        </div>
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="container detail-skeleton">
      <div className="skeleton detail-skeleton__poster" />
      <div className="detail-skeleton__content">
        <div className="skeleton detail-skeleton__title" />
        <div className="detail-skeleton__meta">
          <div className="skeleton skeleton--pill" />
          <div className="skeleton skeleton--pill" />
          <div className="skeleton skeleton--pill" />
        </div>
        <div className="skeleton detail-skeleton__text" />
        <div className="skeleton detail-skeleton__text" />
        <div className="skeleton detail-skeleton__text detail-skeleton__text--short" />
        <div className="detail-skeleton__actions">
          <div className="skeleton detail-skeleton__btn" />
          <div className="skeleton detail-skeleton__btn" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ type = 'card', ...props }) {
  if (type === 'row') return <MovieRowSkeleton {...props} />;
  if (type === 'grid') return <MovieGridSkeleton {...props} />;
  if (type === 'hero') return <HeroSkeleton {...props} />;
  if (type === 'detail') return <DetailSkeleton {...props} />;
  return <MovieCardSkeleton {...props} />;
}
