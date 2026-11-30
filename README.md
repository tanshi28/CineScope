# 🎬 CineScope — Movie Discovery & Review Platform

CineScope is a modern, responsive, frontend-only movie discovery and review web application built with **React.js, Vite, HTML5, CSS3, and modern JavaScript (ES6)**. Inspired by Netflix and Letterboxd, CineScope features a dark cinematic design with vibrant purple accents, smooth transitions, glassmorphic UI elements, and persistent client-side data storage.

---

## 🌟 Key Features

### 1. 🍿 Homepage
- **Navigation Bar**:
  - CineScope cinematic logo.
  - Links: *Home*, *Explore*, *Genres*, *My Watchlist* (with dynamic count badge).
  - Expandable search input with instant query routing.
  - User session display / avatar with dropdown menu (*Profile*, *My Watchlist*, *Sign Out*).
  - Responsive mobile drawer menu.
- **Hero Banner Carousel**:
  - Full-width backdrop image with gradient overlay.
  - Movie title, release year, genre tags, and rating.
  - **"Watch Trailer"** button that opens an embedded YouTube trailer modal.
  - **"Explore Movie"** button for direct navigation to the movie details page.
  - Auto-advancing slides with interactive pagination dots and arrow controls.
- **Curated Movie Rows**:
  - 🔥 *Trending This Week* (scrollable row with hover effects).
  - ⭐ *Top Rated Movies*.
  - 🎭 *Popular Genres* with colorful gradient cards.
  - 🗓️ *Upcoming Movies*.
  - 🎦 *Now Playing*.
- **Personalized Recommendations Section**:
  - Automatically suggests titles based on favorite genres, watchlist entries, and user ratings.
  - Clear rationale badge: *"Recommended because you enjoy Thriller movies"*.

---

### 2. 🔍 Explore Movies Page
- **Movie Grid**: Responsive multi-column layout displaying movie cards with posters, ratings, and year.
- **Search**: Live title search across TMDB.
- **Filters**:
  - Filter by Genre.
  - Filter by Release Year.
  - Filter by Minimum User Rating (6+, 7+, 8+, 9+).
- **Sort Options**:
  - Most Popular.
  - Highest Rated.
  - Newest First.
  - Oldest First.
  - Title A–Z.
- **Array Methods Used**: `filter()`, `map()`, `sort()`, `find()`.
- **Clear Filters Button**: Instant reset of search and filter criteria.
- **Zero-State**: Helpful fallback view with an action button when no movies match criteria.

---

### 3. 🎥 Movie Details Page (`/movie/:id`)
- **Visuals**: High-resolution backdrop image and poster with fallback handlers.
- **Metadata**: Title, tagline, runtime (formatted `Xh Ym`), release date, genres, and vote statistics.
- **Director & Cast**: Displays director credit and horizontal scroller of cast profiles with character names.
- **YouTube Trailer**: Embedded responsive modal player.
- **Interactive Actions**:
  - **Add to / Remove from Watchlist**.
  - **Watchlist Status Switcher**: Toggle between *Want to Watch*, *Watching*, and *Watched*.
  - **Interactive 5-Star Rating**: Allows users to rate the movie (1–5 stars) saved immediately in LocalStorage.
  - **"Write a Review" Button**: Smooth-scrolls directly to the review submission form.
- **Similar Movies**: Recommendations row of related movies.

---

### 4. ✍️ Movie Review System (CRUD)
- **Review Form**:
  - Username (auto-filled if logged in).
  - Interactive 1–5 Star Rating picker.
  - Review Title.
  - Review Description with character counter and minimum character validation.
- **CRUD Operations**:
  - **Create**: Submit reviews persisted in browser LocalStorage.
  - **Read**: Display all submitted reviews for that movie with username, stars, formatted date, and edit timestamps.
  - **Update**: Edit review inline with pre-populated form fields.
  - **Delete**: Remove review with instant state update.
- **Community Rating**: Automatically calculates and displays the average user rating across all user reviews for that movie.

---

### 5. 🔖 Personal Watchlist Page (`/watchlist`)
- **Status Tabs**:
  - *All Movies*.
  - *Want to Watch* (🔖).
  - *Currently Watching* (👁️).
  - *Watched* (✅).
- **Interactive Card Management**:
  - View poster, title, rating, release year, and overview.
  - One-click status switcher between *Want*, *Watching*, and *Watched*.
  - Remove movie from watchlist.
  - Displays formatted date when the movie was added.
- **Empty States**: Customized empty states encouraging users to explore and add movies.

---

### 6. ✨ Recommendation Engine (`recommendationEngine.js`)
- Pure client-side algorithm using:
  1. Favorite genres selected in Profile or Genre pages.
  2. Genres from movies present in the user's watchlist.
  3. Genres from movies rated 4 or 5 stars by the user.
- Excludes movies already marked as **Watched**.
- Fallback to handpicked trending cinema when the user is new.

---

### 7. 👤 User Authentication & Profile (Frontend Demo)
- **Registration**:
  - Fields: Full name, Email, Password, Confirm password.
  - Validates email format, minimum password length, and checks against duplicate registered emails in `localStorage`.
- **Login**:
  - Validates credentials against stored users.
  - **"Try Demo Account"** button that automatically creates and logs into a demo account (`demo@cinescope.com`).
- **User Profile (`/profile`)**:
  - User details & avatar badge.
  - Summary stats: Watchlist count, Watched count, Total reviews written, Movies rated.
  - Watchlist breakdown visual progress bars.
  - Interactive **Favorite Genres Manager** (click to toggle genres).
  - History of all reviews authored by the user with links to respective movies.
  - Watchlist thumbnail preview grid.
  - Sign Out button.

---

## 🛠️ Tech Stack & Architecture

- **React 18** + **Vite 5** (Fast ES module dev server & optimized rollup production builds)
- **React Router v6** (Browser history routing, dynamic movie ID routing, protected routes)
- **React Hooks & Context API** (`useState`, `useEffect`, `useCallback`, `useContext`, `useRef`)
- **Data Storage**:
  - `localStorage` for `cs_user`, `cs_users`, `cs_watchlist`, `cs_reviews`, and `cs_preferences`.
  - `sessionStorage` for caching TMDB API responses to avoid rate limits and minimize redundant network calls.
- **TMDB API & Built-in Mock Fallback**:
  - Real-time queries to TMDB v3 API.
  - Built-in curated movie dataset (`mockMovies.js`) used seamlessly if TMDB API is offline or network fails.
- **Styling**:
  - Custom CSS3 variables (`global.css`).
  - Dark cinematic palette: `#0a0a0f` deep dark background, `#8b5cf6` purple accents, glassmorphic cards, smooth CSS keyframe animations.
  - Responsive layouts tailored for mobile, tablet, and desktop screens.

---

## 🎓 Course Syllabus & UI/UX Lecture Compliance Mapping

Every concept taught across the course lectures in the `uiux` curriculum is strictly implemented and documented within CineScope. You can also view the live interactive mapping directly inside the web application at the **`/syllabus`** route.

| Module | Lecture Source Presentation | Key Syllabus Topics Covered | CineScope Implementation Files & Code |
| :--- | :--- | :--- | :--- |
| **Module 1: HTML Semantic Standards** | `Lec1_ HTML Complete.pptx` | Structural tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), Lists (`<ul>`, `<ol>`, `<dl>`, `<dt>`, `<dd>`), Forms (`<form>`, `<input>`, `<textarea>`, `<select>`), Tables, Figure tags (`<figure>`, `<figcaption>`, `<time>`, `<cite>`). | • `src/components/common/Navbar.jsx` (`<header>`, `<nav>`)<br>• `src/pages/Watchlist.jsx` (`<article>`, `<time>`)<br>• `src/pages/MovieDetail.jsx` (`<dl>`, `<figure>`, `<cite>`)<br>• `src/components/movie/ReviewSection.jsx` (`<form>`, `<textarea>`) |
| **Module 2: HTML5 APIs & Multimedia** | `HTML 5.pptx` | • **`<canvas>` 2D Graphics API**: `getContext('2d')`, linear/radial gradients, arcs, barcode lines, `.toDataURL('image/png')`<br>• **`<audio>` Multimedia**: `<audio controls>`, `preload="none"`, `loop`, Web Audio API sound synthesis<br>• **HTML5 Form Validation**: `required`, `minlength`, `type="email"` | • `src/components/common/MovieTicketModal.jsx` (Live VIP Ticket Pass canvas generator with download)<br>• `src/components/common/CinemaAudio.jsx` (Ambient theatre soundscape)<br>• `src/pages/Register.jsx` & `Login.jsx` (HTML5 validation) |
| **Module 3: CSS3 & Theming** | `CSS.pptx` | Selectors (element, class `.`, id `#`, universal `*`, pseudo `:hover`, `:focus-visible`, `:disabled`), Specificity, Box Model (`margin`, `border`, `padding`, `box-sizing: border-box`), CSS Variables (`--bg-primary`, `--accent-purple`), Linear & Radial Gradients, Shadows, Transitions & Keyframe Animations (`@keyframes shimmer`, `pulseGlow`). | • `src/styles/global.css` (Universal reset, theme tokens, keyframe animations)<br>• `src/components/common/LoadingSkeleton.css` (Shimmer skeleton loaders)<br>• `src/components/common/MovieCard.css` (Glow hover lift, badge styling) |
| **Module 4: Flexbox & Grid Layouts** | `CSS display - Flexbox.pptx` | `display: flex`, `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `gap`, `flex-grow`, `flex-shrink`; `display: grid`, `grid-template-columns: repeat(auto-fill, minmax(195px, 1fr))`, `fr` units, Responsive Breakpoints (`@media (max-width: 1024px, 768px, 600px)`). | • `src/components/home/MovieRow.css` (Flex horizontal scroller)<br>• `src/pages/Explore.css` (Responsive auto-fit movie grid)<br>• `src/components/common/Navbar.css` (Flexbox header & mobile drawer)<br>• `src/pages/MovieDetail.css` (2-column responsive layout) |
| **Module 5: JavaScript ES6+ & Web Storage** | `Lec4_JS.pptx`<br>`Lec4_JS_Lec1.pptx` | Scoping (`let`, `const`), Template Literals (`` `${var}` ``), Arrow Functions, Object & Array Destructuring, Spread Operator (`...`), Array Methods (`filter()`, `map()`, `reduce()`, `find()`, `some()`, `sort()`), HTML5 Drag & Drop API (`draggable`, `onDragStart`, `onDragOver`, `onDrop`), `localStorage` & `sessionStorage`. | • `src/services/storage.js` (Pure LocalStorage CRUD)<br>• `src/services/tmdb.js` (Promises, async/await, SessionStorage cache)<br>• `src/pages/Watchlist.jsx` (Native Drag and Drop status switcher)<br>• `src/pages/Explore.jsx` (Array filter/sort engine) |
| **Module 6: Reactive Architecture** | `Lec5_Frontend_ReactiveProgramming (1).pptx` | Single Page Application (SPA) CSR architecture, Unidirectional Data Flow, MVC/MVVM state management, Observer Pattern / Context subscriptions, Non-blocking asynchronous UI updates. | • `src/context/AppContext.jsx` (Controller/Store propagating state to subscriber components)<br>• `src/services/storage.js` (Model)<br>• `src/components/` & `src/pages/` (Views) |
| **Module 7: React.js & Hooks** | `Lec6_React (1).pptx` | Functional Components, JSX syntax, Props passing, `useState`, `useEffect`, `useCallback`, `useContext`, `useRef`, Code Splitting (`React.lazy()`, `<Suspense>`), React Router v6 (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `Link`, `NavLink`, `useParams`, `useNavigate`). | • `src/App.jsx` (Routes, lazy loading, protected routes)<br>• `src/context/AppContext.jsx` (`useContext`, `useState`, `useEffect`)<br>• `src/components/common/MovieTicketModal.jsx` (`useRef` for Canvas manipulation) |

---

## 🚀 Running the Project

```bash
# Navigate to the project directory
cd cinescope

# Install dependencies (already installed)
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:3000
```
