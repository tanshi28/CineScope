import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Code2, Layout, Layers, Cpu, Sparkles, CheckCircle2,
  ExternalLink, Move, Ticket, Database, Zap, Compass, Music,
} from 'lucide-react';
import CinemaAudio from '../components/common/CinemaAudio';
import './SyllabusPage.css';

export default function SyllabusPage() {
  const [activeModule, setActiveModule] = useState('all');

  const modules = [
    {
      id: 'html5',
      code: 'MODULE 1',
      title: 'HTML & HTML5 Semantic Standards',
      ppts: ['Lec1_ HTML Complete.pptx', 'HTML 5.pptx'],
      topics: [
        'Semantic Tags: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>',
        'Figure & Caption: <figure>, <figcaption>, <time>, <cite>, <abbr>',
        'HTML5 Forms: Form validation attributes (required, pattern, type="email", minlength)',
        'HTML5 <canvas> API: 2D Context, linear/radial gradients, arcs, and text rendering (Live VIP Cinema Pass generator)',
        'HTML5 Media: Embedded YouTube trailer iframes, video/audio responsive players',
      ],
      implementation: 'Applied in Navbar (<nav>), Watchlist (<article>, <time>), MovieDetail (<dl>, <figure>, <cite>), and MovieTicketModal (<canvas>).',
    },
    {
      id: 'css',
      code: 'MODULE 2',
      title: 'CSS Foundations, CSS3 & Theming',
      ppts: ['CSS.pptx'],
      topics: [
        'CSS Syntax: Selectors (Element, Class ., ID #, Universal *, Pseudo-classes :hover, :focus-visible)',
        'Cascading Order, Specificity, and External Style Sheets',
        'CSS Box Model: margin, border, padding, and box-sizing: border-box reset',
        'CSS3 Variables: Custom properties (--bg-primary, --accent-purple, --radius-md)',
        'Modern Visuals: Linear & radial gradients, box-shadows, text-shadows, border-radius',
        'Animations: @keyframes (shimmer, pulseGlow, float), cubic-bezier smooth transitions',
      ],
      implementation: 'Architected in src/styles/global.css, CSS module files, custom scrollbar, and glowing hover states.',
    },
    {
      id: 'flexgrid',
      code: 'MODULE 3',
      title: 'CSS Display, Flexbox & CSS Grid Layouts',
      ppts: ['CSS display - Flexbox.pptx'],
      topics: [
        'Display Values: inline, block, inline-block, flex, grid',
        'Flexbox Container: display: flex, flex-direction (row/column), flex-wrap, justify-content, align-items, gap',
        'Flexbox Items: flex-grow, flex-shrink, flex-basis, flex-flow shorthand',
        'CSS Grid Container: display: grid, grid-template-columns, grid-template-rows, gap',
        'Advanced Grid: repeat(auto-fill, minmax(195px, 1fr)), fr units, responsive column stacking',
        'Responsive Web Design: Mobile-first @media (max-width: 1024px, 768px, 600px)',
      ],
      implementation: 'Implemented in MovieRow.css (flex horizontal track), Explore.css (responsive grid), and Navbar.css (flexbox alignment).',
    },
    {
      id: 'js',
      code: 'MODULE 4',
      title: 'JavaScript Core & ES6+ Specifications',
      ppts: ['Lec4_JS.pptx', 'Lec4_JS_Lec1.pptx', 'Lec6_React (1).pptx'],
      topics: [
        'ES6 Block Scoping: let and const vs legacy var',
        'Template Literals: Backticks (``) with embedded string interpolation ${expression}',
        'Arrow Functions: () => {} syntax and lexical this binding',
        'Destructuring: Object { id, title, rating } and Array [first, ...rest] destructuring',
        'Spread Operator: ... for array cloning, object merging, and immutability',
        'Array Methods: filter(), map(), reduce(), find(), some(), sort(), slice()',
        'Asynchronous Programming: Promises, async/await, fetch() HTTP requests, try/catch error handling',
        'HTML5 Drag and Drop API: draggable="true", onDragStart, onDragOver, onDrop on Watchlist cards',
        'Web Storage APIs: localStorage (permanent CRUD) and sessionStorage (API query caching)',
      ],
      implementation: 'Powering src/services/storage.js, src/services/tmdb.js, array filtering in Explore.jsx, and drag & drop in Watchlist.jsx.',
    },
    {
      id: 'reactive',
      code: 'MODULE 5',
      title: 'Frontend Reactive Architecture & Design Patterns',
      ppts: ['Lec5_Frontend_ReactiveProgramming (1).pptx'],
      topics: [
        'Architecture Styles: MVC (Model-View-Controller) vs MVP vs MVVM vs MVA patterns',
        'Single Page Application (SPA): Client-Side Rendering (CSR) via React Router v6 vs SSR',
        'Unidirectional Data Flow: Single-direction state passing from parent context to view children',
        'Reactive Programming: Data streams, Event-driven state propagation, and Observer-like Context subscribers',
        'AJAX & Non-Blocking I/O: Asynchronous data fetching with fallbacks to avoid blocking UI thread',
      ],
      implementation: 'Structured via AppContext.jsx (Controller/State), storage.js (Model), and components/ (Views).',
    },
    {
      id: 'react',
      code: 'MODULE 6',
      title: 'React.js Component Architecture & Hooks',
      ppts: ['Lec6_React (1).pptx'],
      topics: [
        'Component Architecture: Modular functional components, nesting, reusability, separation of concerns',
        'JSX Syntax: Embedded expressions, className, semantic HTML, fragment syntax (<>...</>)',
        'useState Hook: Reactive state management for forms, filters, toggles, modals, and carousel slides',
        'useEffect Hook: Component lifecycle management, side-effect data fetching, scroll listeners',
        'useCallback Hook: Performance optimization for memoized filtering functions',
        'useContext Hook: Global AppContext providing user session, watchlist, and notification toasts',
        'useRef Hook: Direct DOM references for search focus, horizontal scrolling, and Canvas rendering',
        'React Router v6: Dynamic routing (/movie/:id), URL query search params, protected routes',
      ],
      implementation: 'App.jsx, AppContext.jsx, and all interactive pages across the CineScope application.',
    },
  ];

  const filteredModules =
    activeModule === 'all'
      ? modules
      : modules.filter((m) => m.id === activeModule);

  return (
    <main className="page syllabus-page">
      <div className="container">
        {/* Header Banner */}
        <header className="syllabus__header">
          <div className="syllabus__badge">
            <Sparkles size={14} />
            <span>Academic Curriculum Alignment</span>
          </div>
          <h1 className="syllabus__title">UI/UX Syllabus Code Mapping</h1>
          <p className="syllabus__subtitle">
            Every concept from your course lectures (HTML5, CSS3, Flexbox/Grid, ES6 JavaScript, Reactive Architecture, and React.js) has been implemented in CineScope.
          </p>

          {/* Module Selector Filter */}
          <div className="syllabus__filter-pills" role="tablist">
            <button
              className={`syllabus__pill ${activeModule === 'all' ? 'syllabus__pill--active' : ''}`}
              onClick={() => setActiveModule('all')}
            >
              All Modules ({modules.length})
            </button>
            {modules.map((m) => (
              <button
                key={m.id}
                className={`syllabus__pill ${activeModule === m.id ? 'syllabus__pill--active' : ''}`}
                onClick={() => setActiveModule(m.id)}
              >
                {m.code}: {m.title.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </header>

        {/* Modules Grid */}
        <section className="syllabus__grid" aria-label="Course Syllabus Modules">
          {filteredModules.map((m) => (
            <article key={m.id} className="syllabus-card animate-slideup">
              <div className="syllabus-card__header">
                <span className="badge badge-purple">{m.code}</span>
                <h2 className="syllabus-card__title">{m.title}</h2>
                <div className="syllabus-card__ppts">
                  <BookOpen size={14} />
                  <span>Lecture Source: {m.ppts.join(' & ')}</span>
                </div>
              </div>

              <div className="syllabus-card__body">
                <h3 className="syllabus-card__subheading">Key Concepts Covered:</h3>
                <ul className="syllabus-card__list">
                  {m.topics.map((t, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} className="syllabus-card__check" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="syllabus-card__implementation-box">
                  <div className="syllabus-card__imp-header">
                    <Code2 size={15} />
                    <span>How CineScope Implements This:</span>
                  </div>
                  <p className="syllabus-card__imp-text">{m.implementation}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Live Interactive Feature Showcases */}
        <section className="syllabus__showcase-section">
          <h2 className="section-title">
            <Zap size={22} />
            <span>Interactive Syllabus Demos in CineScope</span>
          </h2>

          <div className="syllabus__showcase-grid">
            <div className="syllabus__showcase-card">
              <div className="syllabus__showcase-icon-wrap">
                <Ticket size={24} />
              </div>
              <h3>HTML5 Canvas VIP Pass</h3>
              <p>
                Generates a movie souvenir pass in real-time using the HTML5 2D Canvas context, gradients, arc cutouts, and typography.
              </p>
              <Link to="/movie/27205" className="btn btn-outline btn-sm">
                Try on Inception Details →
              </Link>
            </div>

            <div className="syllabus__showcase-card">
              <div className="syllabus__showcase-icon-wrap">
                <Move size={24} />
              </div>
              <h3>HTML5 Drag and Drop Watchlist</h3>
              <p>
                Drag saved movie cards and drop them onto "Want to Watch", "Watching", or "Watched" tabs with instant LocalStorage sync.
              </p>
              <Link to="/watchlist" className="btn btn-outline btn-sm">
                Try Watchlist Drag & Drop →
              </Link>
            </div>

            <div className="syllabus__showcase-card">
              <div className="syllabus__showcase-icon-wrap">
                <Database size={24} />
              </div>
              <h3>ES6 Array Methods & LocalStorage</h3>
              <p>
                Full CRUD operations for reviews and watchlist using map(), filter(), reduce(), and persistent localStorage APIs.
              </p>
              <Link to="/explore" className="btn btn-outline btn-sm">
                Try Explore Filter Engine →
              </Link>
            </div>
          </div>

          {/* Interactive Live Audio Demonstrator (HTML 5.pptx slides 28-36) */}
          <div style={{ marginTop: '2rem' }}>
            <CinemaAudio />
          </div>
        </section>
      </div>
    </main>
  );
}
