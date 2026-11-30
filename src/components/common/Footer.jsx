import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Twitter, Instagram, Youtube, Github, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span>🎬</span>
            <span className="footer__logo-text">CineScope</span>
          </Link>
          <p className="footer__tagline">
            Your cinematic universe — discover, review and share the movies you love.
          </p>
          <div className="footer__social">
            {[
              { icon: <Twitter size={18} />, href: '#', label: 'Twitter' },
              { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
              { icon: <Youtube size={18} />, href: '#', label: 'YouTube' },
              { icon: <Github size={18} />, href: '#', label: 'GitHub' },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} className="footer__social-link" aria-label={label}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__links-grid">
          <div className="footer__col">
            <h4>Discover</h4>
            <ul>
              <li><Link to="/explore">Explore Movies</Link></li>
              <li><Link to="/genres">Browse Genres</Link></li>
              <li><Link to="/explore?sort=popularity.desc">Trending</Link></li>
              <li><Link to="/explore?sort=vote_average.desc">Top Rated</Link></li>
              <li><Link to="/explore?sort=primary_release_date.desc">New Releases</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Community</h4>
            <ul>
              <li><Link to="/register">Join CineScope</Link></li>
              <li><Link to="/watchlist">My Watchlist</Link></li>
              <li><Link to="/profile">Your Profile</Link></li>
              <li><Link to="/syllabus">Syllabus & UI/UX Architecture</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Genres</h4>
            <ul>
              <li><Link to="/genres?g=28">Action</Link></li>
              <li><Link to="/genres?g=35">Comedy</Link></li>
              <li><Link to="/genres?g=27">Horror</Link></li>
              <li><Link to="/genres?g=878">Sci-Fi</Link></li>
              <li><Link to="/genres?g=18">Drama</Link></li>
              <li><Link to="/genres?g=53">Thriller</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} CineScope. Built with <Heart size={13} className="footer__heart" /> for cinema lovers.
          </p>
          <p className="footer__tmdb">
            Movie data provided by{' '}
            <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">
              TMDB API
            </a>
            {' '}— This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}
