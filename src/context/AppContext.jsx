import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getCurrentUser, loginUser, logoutUser, registerUser,
  getWatchlist, addToWatchlist, removeFromWatchlist, updateWatchlistStatus,
  getAllReviews, addReview, updateReview, deleteReview,
  getPreferences, toggleFavoriteGenre, rateMovie,
} from '../services/storage';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [preferences, setPreferences] = useState({ favoriteGenres: [], ratedMovies: {} });
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  // Boot
  useEffect(() => {
    setUser(getCurrentUser());
    setWatchlist(getWatchlist());
    setReviews(getAllReviews());
    setPreferences(getPreferences());
    setLoading(false);
  }, []);

  // Toast
  const notify = useCallback((message, type = 'success') => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => setNotification(null), 3200);
  }, []);

  // ─── Auth ────────────────────────────────────────────────────────
  const login = async (email, password) => {
    const u = loginUser(email, password);
    setUser(u);
    setWatchlist(getWatchlist());
    setReviews(getAllReviews());
    setPreferences(getPreferences());
    notify(`Welcome back, ${u.name}! 🎬`);
    return u;
  };

  const logout = () => {
    logoutUser();
    setUser(null);
    notify('Logged out successfully.');
  };

  const register = async (data) => {
    const u = registerUser(data);
    loginUser(data.email, data.password);
    setUser({ id: u.id, name: u.name, email: u.email, createdAt: u.createdAt });
    notify(`Welcome to CineScope, ${u.name}! 🍿`);
    return u;
  };

  // ─── Watchlist ───────────────────────────────────────────────────
  const addMovie = (movie) => {
    if (watchlist.find((m) => m.id === movie.id)) {
      notify('Already in your watchlist.', 'info');
      return;
    }
    setWatchlist(addToWatchlist(movie));
    notify(`"${movie.title}" added to watchlist! 🎬`);
  };

  const removeMovie = (movieId) => {
    setWatchlist(removeFromWatchlist(movieId));
    notify('Removed from watchlist.');
  };

  const updateMovieStatus = (movieId, status) => {
    setWatchlist(updateWatchlistStatus(movieId, status));
  };

  const isWatchlisted = (movieId) => watchlist.some((m) => m.id === movieId);

  // ─── Reviews ─────────────────────────────────────────────────────
  const submitReview = (review) => {
    const r = addReview(review);
    setReviews(getAllReviews());
    notify('Review submitted! ⭐');
    return r;
  };

  const editReview = (id, data) => {
    updateReview(id, data);
    setReviews(getAllReviews());
    notify('Review updated!');
  };

  const removeReview = (id) => {
    deleteReview(id);
    setReviews(getAllReviews());
    notify('Review deleted.');
  };

  const getMovieReviewsCtx = (movieId) =>
    reviews.filter((r) => r.movieId === String(movieId));

  // ─── Preferences ─────────────────────────────────────────────────
  const toggleGenre = (genreId) => {
    const p = toggleFavoriteGenre(genreId);
    setPreferences(p);
  };

  const rateMovieCtx = (movieId, rating) => {
    const p = rateMovie(movieId, rating);
    setPreferences(p);
  };

  return (
    <AppContext.Provider value={{
      user, loading, notification,
      watchlist, addMovie, removeMovie, updateMovieStatus, isWatchlisted,
      reviews, submitReview, editReview, removeReview, getMovieReviewsCtx,
      preferences, toggleGenre, rateMovieCtx,
      login, logout, register, notify,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
