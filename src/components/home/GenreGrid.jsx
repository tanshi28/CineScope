import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENRES, GENRE_ICONS } from '../../services/config';
import './GenreGrid.css';

const GENRE_GRADIENTS = [
  'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
  'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
  'linear-gradient(135deg, #d97706 0%, #ef4444 100%)',
  'linear-gradient(135deg, #059669 0%, #10b981 100%)',
  'linear-gradient(135deg, #db2777 0%, #f59e0b 100%)',
  'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
  'linear-gradient(135deg, #e11d48 0%, #fb923c 100%)',
  'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  'linear-gradient(135deg, #0d9488 0%, #3b82f6 100%)',
];

export default function GenreGrid() {
  return (
    <section className="genre-grid-section page-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span>🎭</span>
            <span>Popular Genres</span>
          </h2>
          <Link to="/genres" className="section-view-all">
            <span>Browse All Genres</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="genre-grid">
          {GENRES.slice(0, 9).map((genre, i) => (
            <Link
              key={genre.id}
              to={`/genres?g=${genre.id}`}
              className="genre-card"
              style={{ '--genre-gradient': GENRE_GRADIENTS[i % GENRE_GRADIENTS.length] }}
            >
              <div className="genre-card__glow" />
              <div className="genre-card__content">
                <span className="genre-card__icon">{GENRE_ICONS[genre.id] || '🎬'}</span>
                <span className="genre-card__name">{genre.name}</span>
                <span className="genre-card__explore">Explore Collection</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
