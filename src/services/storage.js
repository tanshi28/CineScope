// LocalStorage key constants
const KEYS = {
  USER: 'cs_user',
  USERS: 'cs_users',
  WATCHLIST: 'cs_watchlist',
  REVIEWS: 'cs_reviews',
  PREFERENCES: 'cs_preferences',
};

// Generic helpers
const get = (key) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch { return null; }
};
const set = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};
const remove = (key) => { try { localStorage.removeItem(key); } catch {} };

// ─── Auth ─────────────────────────────────────────────────────────────
export const getUsers = () => get(KEYS.USERS) || [];
export const saveUsers = (users) => set(KEYS.USERS, users);

export const registerUser = ({ name, email, password }) => {
  const users = getUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered.');
  }
  const user = { id: Date.now().toString(), name, email, password, createdAt: new Date().toISOString() };
  saveUsers([...users, user]);
  return user;
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) throw new Error('Invalid email or password.');
  const { password: _, ...safeUser } = user;
  set(KEYS.USER, safeUser);
  return safeUser;
};

export const logoutUser = () => remove(KEYS.USER);
export const getCurrentUser = () => get(KEYS.USER);
export const updateCurrentUser = (data) => {
  const user = getCurrentUser();
  if (!user) return;
  const updated = { ...user, ...data };
  set(KEYS.USER, updated);
  const users = getUsers().map((u) => (u.id === user.id ? { ...u, ...data } : u));
  saveUsers(users);
  return updated;
};

// ─── Watchlist ─────────────────────────────────────────────────────────
export const getWatchlist = () => get(KEYS.WATCHLIST) || [];

export const addToWatchlist = (movie) => {
  const list = getWatchlist();
  if (list.find((m) => m.id === movie.id)) return list;
  const updated = [...list, { ...movie, status: 'want', addedAt: new Date().toISOString() }];
  set(KEYS.WATCHLIST, updated);
  return updated;
};

export const removeFromWatchlist = (movieId) => {
  const updated = getWatchlist().filter((m) => m.id !== movieId);
  set(KEYS.WATCHLIST, updated);
  return updated;
};

export const updateWatchlistStatus = (movieId, status) => {
  const updated = getWatchlist().map((m) =>
    m.id === movieId ? { ...m, status } : m
  );
  set(KEYS.WATCHLIST, updated);
  return updated;
};

export const isInWatchlist = (movieId) =>
  getWatchlist().some((m) => m.id === movieId);

// ─── Reviews ─────────────────────────────────────────────────────────
export const getAllReviews = () => get(KEYS.REVIEWS) || [];

export const getMovieReviews = (movieId) =>
  getAllReviews().filter((r) => String(r.movieId) === String(movieId));

export const addReview = (review) => {
  const reviews = getAllReviews();
  const newReview = {
    ...review,
    id: review.id || `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  };
  set(KEYS.REVIEWS, [...reviews, newReview]);
  return newReview;
};

export const updateReview = (reviewId, data) => {
  const updated = getAllReviews().map((r) =>
    r.id === reviewId ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
  );
  set(KEYS.REVIEWS, updated);
  return updated.find((r) => r.id === reviewId);
};

export const deleteReview = (reviewId) => {
  const updated = getAllReviews().filter((r) => r.id !== reviewId);
  set(KEYS.REVIEWS, updated);
};

export const getAverageRating = (movieId) => {
  const reviews = getMovieReviews(movieId);
  if (!reviews.length) return null;
  return (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
};

// ─── User Preferences ─────────────────────────────────────────────────
export const getPreferences = () =>
  get(KEYS.PREFERENCES) || { favoriteGenres: [], ratedMovies: {} };

export const savePreferences = (prefs) => set(KEYS.PREFERENCES, prefs);

export const toggleFavoriteGenre = (genreId) => {
  const prefs = getPreferences();
  const fav = prefs.favoriteGenres || [];
  const updated = fav.includes(genreId)
    ? fav.filter((g) => g !== genreId)
    : [...fav, genreId];
  const newPrefs = { ...prefs, favoriteGenres: updated };
  savePreferences(newPrefs);
  return newPrefs;
};

export const rateMovie = (movieId, rating) => {
  const prefs = getPreferences();
  const newPrefs = { ...prefs, ratedMovies: { ...prefs.ratedMovies, [movieId]: rating } };
  savePreferences(newPrefs);
  return newPrefs;
};
