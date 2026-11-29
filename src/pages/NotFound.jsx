import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="page notfound">
      <div className="notfound__content animate-slideup">
        <div className="notfound__code">404</div>
        <h1 className="notfound__title">Scene Not Found</h1>
        <p className="notfound__text">
          Looks like this page got lost on the cutting room floor. Let's get you back to the movies!
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn-primary btn-lg">🏠 Back to Home</Link>
          <Link to="/explore" className="btn btn-outline btn-lg">🎬 Explore Movies</Link>
        </div>
      </div>
    </main>
  );
}
