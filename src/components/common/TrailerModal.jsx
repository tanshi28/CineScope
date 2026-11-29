import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './TrailerModal.css';

export default function TrailerModal({ trailerKey, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!trailerKey) return null;

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${title || 'Movie'} trailer`}>
      <div className="trailer-modal" onClick={(e) => e.stopPropagation()}>
        <div className="trailer-modal__header">
          <span className="trailer-modal__title">{title ? `${title} — Official Trailer` : 'Official Trailer'}</span>
          <button className="trailer-modal__close" onClick={onClose} aria-label="Close trailer">
            <X size={20} />
          </button>
        </div>
        <div className="trailer-modal__frame">
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
            title={title ? `${title} Trailer` : 'Movie Trailer'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
