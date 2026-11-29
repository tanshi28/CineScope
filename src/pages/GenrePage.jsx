import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';
import { GENRES, GENRE_ICONS } from '../services/config';
import { getMoviesByGenre } from '../services/tmdb';
import MovieCard from '../components/common/MovieCard';
import { MovieGridSkeleton } from '../components/common/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import './GenrePage.css';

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

export default function GenrePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedGenre, setSelectedGenre] = useState(Number(searchParams.get('g')) || 28);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toggleGenre, preferences } = useApp();

  useEffect(() => {
    if (!selectedGenre) return;
    setLoading(true);
    getMoviesByGenre(selectedGenre)
      .then((data) => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedGenre]);

  const handleSelectGenre = (id) => {
    setSelectedGenre(id);
    setSearchParams({ g: id });
  };

  const selectedGenreObj = GENRES.find((g) => g.id === selectedGenre);
  const isFav = preferences.favoriteGenres?.includes(selectedGenre);

  return (
    <main className="page genre-page">
      <div className="container">
        {/* Header */}
        <div className="genre-page__header">
          <div className="genre-page__badge">
            <Sparkles size={14} />
            <span>Curated Collections</span>
          </div>
          <h1 className="genre-page__title">Browse by Genre</h1>
          <p className="genre-page__subtitle">
            Explore cinema through category tags. Select your favourite genres to tune personalized recommendations.
          </p>
        </div>

        {/* Horizontal Genre Picker Chips */}
        <div className="genre-page__selector-grid">
          {GENRES.map((genre, i) => {
            const isGenreFav = preferences.favoriteGenres?.includes(genre.id);
            const isActive = selectedGenre === genre.id;
            return (
              <button
                key={genre.id}
                className={`genre-page__card ${isActive ? 'genre-page__card--active' : ''}`}
                style={{ '--card-gradient': GENRE_GRADIENTS[i % GENRE_GRADIENTS.length] }}
                onClick={() => handleSelectGenre(genre.id)}
              >
                <span className="genre-page__card-icon">{GENRE_ICONS[genre.id] || '🎬'}</span>
                <span className="genre-page__card-name">{genre.name}</span>
                {isGenreFav && (
                  <span className="genre-page__fav-indicator" title="Favorited">
                    ❤️
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Genre Movies Section */}
        {selectedGenre && (
          <section className="genre-page__results animate-fadein">
            <div className="genre-page__results-header">
              <div>
                <h2 className="section-title">
                  <span>{GENRE_ICONS[selectedGenre] || '🎬'}</span>
                  <span>{selectedGenreObj?.name} Movies</span>
                </h2>
                <p className="genre-page__results-sub">
                  Popular and top-rated titles in the {selectedGenreObj?.name} genre.
                </p>
              </div>

              <button
                className={`btn btn-sm ${isFav ? 'btn-danger' : 'btn-outline'}`}
                onClick={() => toggleGenre(selectedGenre)}
              >
                <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
                <span>{isFav ? 'Remove Favorite' : 'Save as Favorite'}</span>
              </button>
            </div>

            {loading ? (
              <MovieGridSkeleton count={12} />
            ) : movies.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon-wrap">🔍</div>
                <h3>No movies found in this genre</h3>
                <p>Try switching to another genre category above.</p>
              </div>
            ) : (
              <div className="genre-page__movies-grid">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} size="lg" />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
