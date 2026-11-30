import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X, Film, User, LogOut, Bookmark, Compass, Sparkles, ChevronDown, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, watchlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Detect scroll for dynamic blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut Ctrl+K or / to search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 50);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Click outside listener for dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
      setMenuOpen(false);
    }
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: <Film size={16} /> },
    { to: '/explore', label: 'Explore', icon: <Compass size={16} /> },
    { to: '/genres', label: 'Genres', icon: <Sparkles size={16} /> },
    { to: '/watchlist', label: 'My Watchlist', icon: <Bookmark size={16} />, badge: watchlist.length },
    { to: '/syllabus', label: 'Syllabus', icon: <BookOpen size={16} /> },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Brand Logo */}
        <Link to="/" className="navbar__brand" aria-label="CineScope Home">
          <div className="navbar__logo-badge">
            <span className="navbar__logo-icon">🎬</span>
          </div>
          <div className="navbar__logo-text-group">
            <span className="navbar__logo-title">CineScope</span>
            <span className="navbar__logo-subtitle">CINEMA UNIVERSE</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="navbar__desktop-nav" aria-label="Main Navigation">
          <ul className="navbar__links">
            {navLinks.map(({ to, label, icon, badge }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {icon}
                  <span>{label}</span>
                  {badge > 0 && <span className="navbar__badge">{badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="navbar__right">
          {/* Interactive Search Bar */}
          <div className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}>
            <form onSubmit={handleSearchSubmit} className="navbar__search-form">
              <Search size={18} className="navbar__search-form-icon" />
              <input
                ref={searchInputRef}
                type="text"
                className="navbar__search-input"
                placeholder="Search movies by title… (Ctrl+K)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="navbar__search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear query"
                >
                  <X size={14} />
                </button>
              )}
            </form>
            <button
              className="navbar__icon-btn navbar__search-trigger"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                if (!searchOpen) {
                  setTimeout(() => searchInputRef.current?.focus(), 60);
                }
              }}
              aria-label="Toggle Search bar"
              title="Search movies (Ctrl+K)"
            >
              <Search size={19} />
            </button>
          </div>

          {/* User Account / Auth */}
          {user ? (
            <div className="navbar__user-menu" ref={dropdownRef}>
              <button
                className={`navbar__user-btn ${dropdownOpen ? 'navbar__user-btn--active' : ''}`}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-label="User menu"
              >
                <div className="navbar__avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="navbar__username">{user.name.split(' ')[0]}</span>
                <ChevronDown
                  size={15}
                  className={`navbar__chevron ${dropdownOpen ? 'navbar__chevron--rotated' : ''}`}
                />
              </button>

              {dropdownOpen && (
                <div className="navbar__dropdown animate-fadein">
                  <div className="navbar__dropdown-header">
                    <p className="navbar__dropdown-name">{user.name}</p>
                    <p className="navbar__dropdown-email">{user.email}</p>
                  </div>
                  <div className="navbar__dropdown-divider" />
                  <Link to="/profile" className="navbar__dropdown-item">
                    <User size={16} />
                    <span>My Profile</span>
                  </Link>
                  <Link to="/watchlist" className="navbar__dropdown-item">
                    <Bookmark size={16} />
                    <span>My Watchlist</span>
                    {watchlist.length > 0 && (
                      <span className="navbar__badge navbar__badge--sm">{watchlist.length}</span>
                    )}
                  </Link>
                  <div className="navbar__dropdown-divider" />
                  <button
                    className="navbar__dropdown-item navbar__dropdown-item--danger"
                    onClick={logout}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Join Free
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            className="navbar__burger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__mobile-drawer ${menuOpen ? 'navbar__mobile-drawer--open' : ''}`}>
        <form onSubmit={handleSearchSubmit} className="navbar__mobile-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search movies…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <ul className="navbar__mobile-links">
          {navLinks.map(({ to, label, icon, badge }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                }
              >
                {icon}
                <span>{label}</span>
                {badge > 0 && <span className="navbar__badge">{badge}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar__mobile-footer">
          {user ? (
            <div className="navbar__mobile-user-box">
              <Link to="/profile" className="btn btn-outline" style={{ width: '100%' }}>
                <User size={16} /> Profile ({user.name})
              </Link>
              <button
                className="btn btn-danger btn-sm"
                onClick={logout}
                style={{ width: '100%' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          ) : (
            <div className="navbar__mobile-auth-box">
              <Link to="/login" className="btn btn-outline" style={{ width: '100%' }}>
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ width: '100%' }}>
                Create Free Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
