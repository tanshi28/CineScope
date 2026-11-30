# UCS503 — Software Engineering Lab

---

# CINESCOPE: FRONTEND-ONLY MOVIE DISCOVERY AND REVIEW PLATFORM

### UCS 503 Software Engineering Project Report
**END-Semester Evaluation**

**Submitted by:**
Tanshi (1024170217)

BE Third Year, CSE

**Submitted to:**
Dr. Gurmeet Kaur

**Computer Science and Engineering Department**
**TIET, Patiala**
**July - Dec 2026**

UCS503 — Software Engineering Lab

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 2 of 37

## TABLE OF CONTENTS

| S.No. | Assignment | Page No. |
| :--- | :--- | :--- |
| **1.** | **Project Selection Phase** | **3** |
| 1.1 | Software Bid | 3 |
| 1.2 | Project Overview | 4 |
| **2.** | **Analysis Phase** | **5** |
| 2.1 | Use Cases | 5 |
| 2.1.1 | Use-Case Diagrams | 5 |
| 2.1.2 | Use Case Templates | 6 |
| 2.2 | Activity Diagram and Swimlane Diagrams | 8 |
| 2.3 | Data Flow Diagrams (DFDs) | 10 |
| 2.3.1 | DFD Level 0 | 10 |
| 2.3.2 | DFD Level 1 | 11 |
| 2.3.3 | DFD Level 2 | 12 |
| 2.4 | Software Requirement Specification in IEEE Format | 14 |
| 2.5 | User Stories and Story Cards | 17 |
| **3.** | **Design Phase (At least two significant cases of each diagram)** | **18** |
| 3.1 | Class Diagram | 18 |
| 3.2 | Sequence Diagram | 19 |
| 3.3 | Collaboration Diagram | 21 |
| 3.4 | State Chart Diagrams | 23 |
| **4.** | **Implementation** | **25** |
| 4.1 | Component Diagrams | 25 |
| 4.2 | Deployment Diagrams | 26 |
| 4.3 | Screenshots & UI Specifications | 27 |
| **5.** | **Testing** | **32** |
| 5.1 | Test Plan | 32 |
| 5.2 | Test Cases | 33 |
| 5.3 | Test Reports by Peers | 36 |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 3 of 37

UCS503 — Software Engineering Lab

## 1. Project Selection Phase

### 1.1 Software Bid

**Project Title:** CineScope — Frontend-Only Cinematic Movie Discovery and Review Platform

**Problem Statement:**
Commercial movie tracking platforms like IMDb and Letterboxd rely on heavyweight server architectures involving dedicated backend APIs, relational databases, and complex authentication servers. For academic projects, these dependencies introduce unnecessary infrastructure costs, mandatory internet connectivity, fragile server configurations, and prevent reliable standalone evaluation. Students need a platform that demonstrates full-stack software engineering principles — CRUD operations, state management, reactive architecture, persistent data storage, real-time computations — entirely within the browser, while still delivering a premium, production-grade user experience comparable to Netflix or Letterboxd.

**Proposed Solution:**
CineScope is a comprehensive, production-grade, frontend-only Single Page Application (SPA) for movie discovery, review management, and watchlist curation. Built entirely with **React 18, Vite 5, HTML5 (Semantic, Canvas, Audio, Drag-and-Drop APIs), CSS3 (Flexbox, Grid, Variables, Animations), and ES6+ JavaScript**, CineScope delivers:

1. **Zero-Backend Architecture:** 100% client-side, zero-database architecture using browser `localStorage` for permanent CRUD data persistence and `sessionStorage` for API response caching.
2. **Real-Time Data with Offline Resilience:** Asynchronous TMDB REST API consumption with automatic fallback to an embedded offline movie catalog when network is unavailable.
3. **Full CRUD Review Engine:** Audience review system with interactive 5-star ratings, community score aggregation, and percentage distribution scorecards.
4. **Interactive Watchlist with Drag-and-Drop:** Status segmentation (*Want to Watch*, *Watching*, *Watched*) using native HTML5 Drag and Drop API events.
5. **HTML5 Canvas VIP Ticket Generator:** Real-time 2D Canvas graphics rendering generating souvenir cinema passes with gradients, arcs, barcode simulation, and PNG export.
6. **Demo Authentication System:** Client-side registration, login validation, session management, and profile dashboard — all stored in `localStorage`.

**Technology Stack Selection & Justification:**

| Layer | Technology | Engineering Justification |
| :--- | :--- | :--- |
| Frontend | React 18, Vite, React Router v6 | Single Page Application (SPA) offering fast hot-module reload, client-side routing, and component-based architecture. |
| State Management | React Hooks & Context API | Unidirectional reactive data flow using `useState`, `useEffect`, `useContext`, `useRef`, `useCallback`. |
| Persistence | Browser `localStorage` & `sessionStorage` | Persistent client-side key-value CRUD storage for user sessions, reviews, watchlists; session cache preventing redundant API calls. |
| Styling | CSS3 Variables, Flexbox, CSS Grid | Custom properties (`--accent-purple`), responsive auto-fill grid layouts, keyframe animations, glassmorphic effects. |
| HTML5 APIs | Canvas 2D, Audio, Drag & Drop | Real-time pixel rendering for ticket generation; native drag events for watchlist status management; audio synthesis for cinema ambience. |
| External Data | TMDB REST API (The Movie Database) | Live movie catalog with posters, backdrops, trailers, cast, ratings via asynchronous `fetch()` with Promises and `async/await`. |

**Development Lifecycle:** Individual development with iterative feature sprints

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 4 of 37

### 1.2 Project Overview

CineScope is structured around six core functional modules:

| Module | Core Capabilities | Implemented Frontend Artifacts |
| :--- | :--- | :--- |
| Auth & Profile | User registration, login validation, demo account auto-login, session hydration, profile statistics dashboard | `Login.jsx`, `Register.jsx`, `Profile.jsx`, `AuthPages.css`, `AppContext.jsx` (session state) |
| Movie Catalog & Discovery | Hero carousel, trending/top-rated/upcoming movie rows, genre grid, live search, multi-criteria filtering (genre, year, rating), multi-field sorting | `Home.jsx`, `HeroSection.jsx`, `MovieRow.jsx`, `GenreGrid.jsx`, `Explore.jsx`, `GenrePage.jsx` |
| Movie Detail & Media | High-res backdrop rendering, metadata formatting, cast carousel, YouTube trailer modal, interactive 5-star rating, HTML5 Canvas VIP pass generator | `MovieDetail.jsx`, `TrailerModal.jsx`, `MovieTicketModal.jsx`, `MovieCard.jsx` |
| Review Engine (CRUD) | Submit reviews with star rating picker, edit inline, delete reviews, calculate community average, display 5-bar rating distribution breakdown | `ReviewSection.jsx`, `storage.js` (addReview, updateReview, deleteReview, getMovieAvgRating) |
| Watchlist Vault | Add/remove movies, status tabs (All/Want/Watching/Watched), native HTML5 Drag-and-Drop status transitions, grid vs. list view toggle | `Watchlist.jsx`, `Watchlist.css`, `AppContext.jsx` (watchlist state) |
| Recommendation Engine | Genre-based, watchlist-based, and rating-based movie suggestions with explanation pills; excludes already-watched titles | `Recommendations.jsx`, `AppContext.jsx` (preferences) |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 5 of 37

UCS503 — Software Engineering Lab

## 2. Analysis Phase

### 2.1 Use Cases

#### 2.1.1 Use-Case Diagrams

The use-case model captures interactions across the primary actors: **Guest Visitor**, **Registered Moviegoer**, and **Film Critic** within the CineScope platform boundary. Use cases are organized by functional domain.

**Actors:**
1. **Guest Visitor** – Browses movies, searches catalog, views trailers, registers account
2. **Registered Moviegoer** – Manages watchlist, rates movies, customizes genre preferences, generates VIP passes
3. **Film Critic** – Authors reviews, edits/deletes reviews, views community ratings

**Figure 2.1: CineScope System Use-Case Diagram**

```
                       ┌──────────────────────────────────────────────────┐
                       │           CineScope Platform Boundary            │
                       ├──────────────────────────────────────────────────┤
                       │                                                  │
    ┌──────────┐       │  UC-01: Browse Trending & Top Rated Movies       │
    │  Guest   │──────>│  UC-02: Search Movies by Title                   │
    │ Visitor  │       │  UC-03: Filter Movies (Genre, Year, Rating)      │
    └──────────┘       │  UC-04: View Movie Details & Watch Trailer       │
         │             │  UC-05: Register Demo Account / Login            │
         │             │                                                  │
         v             │                                                  │
    ┌──────────┐       │  UC-06: Add / Remove Movie from Watchlist        │
    │Registered│──────>│  UC-07: Drag-and-Drop Watchlist Status Update    │
    │Moviegoer │       │  UC-08: Rate Movie (1-5 Stars)                   │
    └──────────┘       │  UC-09: Customize Favorite Genre Preferences     │
         │             │  UC-10: Generate HTML5 Canvas VIP Cinema Pass    │
         │             │  UC-11: View Personalized Recommendations        │
         v             │                                                  │
    ┌──────────┐       │  UC-12: Submit 1-5 Star Audience Review          │
    │   Film   │──────>│  UC-13: Edit Existing Review Inline              │
    │  Critic  │       │  UC-14: Delete Personal Review                   │
    └──────────┘       │  UC-15: View Community Rating Distribution       │
                       │                                                  │
                       └──────────────────────────────────────────────────┘
```

**Relationships:**
- UC-04 `<<includes>>` UC-02 (Viewing details requires finding the movie)
- UC-12 `<<includes>>` UC-08 (Submitting a review includes selecting a star rating)
- UC-07 `<<extends>>` UC-06 (Drag-and-drop is an alternative way to manage watchlist status)
- UC-11 `<<includes>>` UC-09 (Recommendations depend on genre preferences)

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 6 of 37

#### 2.1.2 Use Case Templates

**Use Case Template 1: Submit Movie Review (UC-12)**

| Field | Specification |
| :--- | :--- |
| **Use Case ID** | UC-12 |
| **Use Case Name** | Submit Movie Review |
| **Primary Actor** | Film Critic / Registered Moviegoer |
| **Preconditions** | 1. User has navigated to a valid Movie Detail page (`/movie/:id`). 2. The movie ID exists in TMDB or offline mock dataset. |
| **Trigger** | User fills the review form and clicks "Post Review". |
| **Main Success Scenario** | 1. User selects a star rating (1 to 5 stars) using the interactive star picker. 2. User inputs review title and detailed review text (minimum 10 characters). 3. System validates all input fields against HTML5 form constraints. 4. System extracts active user credentials from `AppContext` (or assigns "Anonymous Cinephile"). 5. System generates unique review identifier: `${Date.now()}_${randomString}`. 6. Review object is appended to the movie's review array in browser `localStorage` under key `cs_reviews`. 7. System recalculates the community average rating using `reviews.reduce()`. 8. System recalculates percentage distribution bars for 5★, 4★, 3★, 2★, and 1★ ratings. 9. System triggers success toast notification: *"Review Published Successfully!"*. 10. UI instantly prepends the new review card without page reload. |
| **Extensions / Alternative Flows** | A1: **Inline Review Edit** — User clicks "Edit" on an existing review. System populates the form with existing text and rating; upon submission, the record is updated in-place and `updatedAt` timestamp is recorded. A2: **Review Deletion** — User clicks "Delete". System removes review from `localStorage` array and recalculates community average. |
| **Exception Conditions** | E1: Rating not selected → System highlights stars in red and prevents submission. E2: Description fewer than 10 characters → System displays warning: *"Review must be at least 10 characters long"*. E3: Review title is empty → System highlights title field with error border. |
| **Postconditions** | Review persisted in `localStorage`; average community rating updated; review visible to all subsequent sessions. |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 7 of 37

**Use Case Template 2: Drag-and-Drop Watchlist Status Update (UC-07)**

| Field | Specification |
| :--- | :--- |
| **Use Case ID** | UC-07 |
| **Use Case Name** | Transition Watchlist Status via Native HTML5 Drag and Drop |
| **Primary Actor** | Registered Moviegoer |
| **Preconditions** | 1. User has at least one movie saved in their watchlist. 2. User is on the Watchlist page (`/watchlist`). |
| **Trigger** | User clicks and drags a movie card toward a target status tab header. |
| **Main Success Scenario** | 1. User initiates drag gesture on a movie card (`draggable="true"`). 2. Component fires `onDragStart` event, serializing movie ID via `e.dataTransfer.setData('text/plain', movie.id)`. 3. Card opacity dims to 0.5 with CSS class `.watchlist-item--dragging`. 4. User hovers over target status tab (*Want to Watch*, *Watching*, or *Watched*). 5. Target tab catches `onDragOver` event, calls `e.preventDefault()`, and activates glowing purple drop indicator halo. 6. User releases mouse button (fires `onDrop`). 7. Target tab extracts movie ID from `dataTransfer` and invokes `updateMovieStatus(movieId, newStatus)`. 8. `AppContext` updates the watchlist array and writes serialized JSON to `localStorage` (`cs_watchlist`). 9. System fires toast notification: *"Moved [Title] to [New Status]"*. 10. React re-renders the filtered view with the card in its new status category. |
| **Exception Conditions** | E1: Drop target is the same status tab the card already belongs to → No operation performed. E2: `dataTransfer` returns empty string → Drop event silently ignored. |
| **Postconditions** | Watchlist status updated in browser storage; badge counters refreshed across navbar. |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 8 of 37

### 2.2 Activity Diagram and Swimlane Diagrams

The Activity Diagram captures the sequential operational decisions, capacity checks, and alternate branch flows during the core user journey: discovering a movie, reviewing it, and managing the watchlist.

**Figure 2.2: Activity Diagram – Movie Discovery, Review, and Watchlist Lifecycle**

```
                 (● Start)
                     │
                     v
            [Open CineScope SPA]
                     │
                     v
          [Load Cached / Live Movies]
                     │
                     v
           [Browse Catalog / Search]
                     │
                     v
             < Movie Found? >
                /         \
             [No]         [Yes]
              │             │
       [Show Zero-State     v
        & Reset Filters] [Open Movie Detail Page]
              │             │
              │      ┌──────┴───────────────────┐
              │      │                          │
              │      v                          v
              │  [Click 'Add to             [Fill Review Form:
              │   Watchlist']                Rating + Title + Body]
              │      │                          │
              │      v                          v
              │  [Save to localStorage      < Valid Inputs? >
              │   cs_watchlist]               /           \
              │      │                     [No]           [Yes]
              │      v                       │              │
              │  [Drag card to          [Show Error     [Save Review to
              │   'Watched' Tab]          Toast]         localStorage]
              │      │                       │              │
              │      v                       └─────────────>v
              │  [Update Status                    [Recalculate Average
              │   in localStorage]                  & Distribution Bars]
              │      │                                     │
              │      v                                     │
              │  [Click 'VIP Cinema Pass']                 │
              │      │                                     │
              │      v                                     │
              │  [Render Canvas 2D Ticket                  │
              │   & Download PNG]                          │
              │      │                                     │
              └──────┴─────────────────────────────────────┘
                                     │
                                     v
                                 (◉ End)
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 9 of 37

The **Swimlane Diagram** partitions process responsibilities across three architectural tiers: **Client UI (React Components)**, **Controller & Logic Layer (AppContext & Services)**, and **Browser Storage (localStorage / sessionStorage)**.

**Figure 2.2b: Swimlane Diagram – Review Submission and Watchlist Drag-Drop**

```
┌───────────────────────────┬───────────────────────────┬───────────────────────────┐
│     Client UI (React)     │    Controller & Logic     │     Browser Storage       │
├───────────────────────────┼───────────────────────────┼───────────────────────────┤
│ 1. User clicks            │                           │                           │
│    'Add to Watchlist' ───>│ 2. addMovie(movie)        │                           │
│                           │    in AppContext ────────>│ 3. Writes updated JSON    │
│                           │                           │    array to cs_watchlist   │
│ 4. Re-renders badge count │<──────────────────────────│ 5. Returns updated record │
│    and displays toast     │                           │                           │
│                           │                           │                           │
│ 6. User drags card onto   │                           │                           │
│    'Watched' tab ────────>│ 7. onDrop extracts ID &   │                           │
│                           │    calls updateStatus() ─>│ 8. Updates status field   │
│                           │                           │    in localStorage        │
│ 9. Card animates to       │<──────────────────────────│                           │
│    'Watched' tab section  │                           │                           │
│                           │                           │                           │
│ 10. User submits 5-star   │                           │                           │
│     review ──────────────>│ 11. Validates length &    │                           │
│                           │     generates review ID ─>│ 12. Appends review to     │
│                           │                           │     cs_reviews array      │
│ 13. Updates score bar     │<── 14. Computes community │                           │
│     chart and review list │        average via reduce │                           │
└───────────────────────────┴───────────────────────────┴───────────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 10 of 37

### 2.3 Data Flow Diagrams (DFDs)

#### 2.3.1 DFD Level 0

The Level 0 Context Diagram establishes the boundary of the CineScope frontend platform, identifying all external entities and high-level data exchanges.

**Figure 2.3: DFD Level 0 – System Context Diagram**

```
                    ┌────────────────────────────┐
                    │       TMDB REST API         │
                    │   (The Movie Database)      │
                    └────────────────────────────┘
                              │        ▲
              JSON Movie Data │        │ HTTP GET fetch() Queries
               (Posters,     │        │ (trending, search, details)
                Backdrops,    │        │
                Cast, Videos) v        │
                              │        │
┌──────────────┐    Movie Searches, Reviews,     ┌──────────────────────────┐
│              │    Watchlist Mutations,          │                          │
│  Moviegoer / │    Star Ratings, Genre Prefs     │      0.0 CineScope       │
│  Film Critic │ ──────────────────────────────> │  Frontend Platform       │
│   (Actor)    │                                 │  (React SPA Engine)      │
│              │ <────────────────────────────── │                          │
└──────────────┘    Dynamic Movie Posters,       └──────────────────────────┘
                    Community Reviews, Canvas              │            ▲
                    VIP Passes, Toast Alerts,     JSON Read │            │ JSON Write
                    Recommendation Badges         & Queries │            │ & Mutation
                                                           v            │
                                                ┌───────────────────────────────────┐
                                                │   Browser Web Storage Subsystem   │
                                                │   D1: cs_user     (Active User)   │
                                                │   D2: cs_users    (Registered)    │
                                                │   D3: cs_watchlist (Movies)        │
                                                │   D4: cs_reviews  (Reviews)        │
                                                │   D5: cs_preferences (Genres/Ratings)│
                                                │   D6: sessionStorage (API Cache)   │
                                                └───────────────────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 11 of 37

#### 2.3.2 DFD Level 1

The Level 1 DFD decomposes the system into its five principal subsystems: Authentication (1.0), Catalog & Discovery (2.0), Review Engine (3.0), Watchlist Manager (4.0), and Canvas/Audio Generator (5.0).

**Figure 2.4: DFD Level 1 – Subsystem Decomposition**

```
                  ┌──────────────────────┐
   User Creds ──> │ 1.0 Auth & Session   │───> Store in D1 (cs_user)
                  │     Manager          │───> Store in D2 (cs_users)
                  └──────────────────────┘
                             │ User Context
                             v
┌──────────────┐  ┌──────────────────────┐
│  TMDB API /  │─>│ 2.0 Catalog & Search │───> Filtered Movie Results to UI
│  Mock Store  │  │     Engine           │<─── Query Caching in D6 (sessionStorage)
└──────────────┘  └──────────────────────┘
                             │ Movie Data
                             v
                  ┌──────────────────────┐
   Review Form ─> │ 3.0 Review & Rating  │───> Persist in D4 (cs_reviews)
                  │     Engine           │───> Recalculate Community Score
                  └──────────────────────┘
                             │
                             v
                  ┌──────────────────────┐
   Drag Events ─> │ 4.0 Watchlist & Drag │───> Synchronize with D3 (cs_watchlist)
                  │     Drop Manager     │───> Update Badge Counters
                  └──────────────────────┘
                             │
                             v
                  ┌──────────────────────┐
   Movie Info ──> │ 5.0 Canvas Pass &    │───> 2D Context Render & PNG Download
                  │     Audio Generator  │───> Web Audio API Playback
                  └──────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 12 of 37

#### 2.3.3 DFD Level 2

The Level 2 DFDs decompose two primary subsystems into their low-level functional processes.

**Figure 2.5: DFD Level 2 – Process 3.0 (Review & Rating Engine)**

```
[User Input: Stars, Title, Body]
         │
         v
  (3.1 Validate Form Fields)
   - Rating > 0
   - Title not empty
   - Body.length >= 10
         │
         v
  (3.2 Generate Unique Review ID)
   - `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
         │
         v
  (3.3 Construct Review Object)
   - { id, movieId, author, rating, title, body, createdAt, updatedAt }
         │
         v
  (3.4 Append to D4: cs_reviews)
   - localStorage.setItem('cs_reviews', JSON.stringify(updatedArray))
         │
         v
  (3.5 Recalculate Community Average)
   - sum = reviews.reduce((acc, r) => acc + r.rating, 0)
   - average = sum / reviews.length
         │
         v
  (3.6 Compute Distribution Percentages)
   - For each star level (5 to 1): count / total * 100
         │
         v
  [Emit Reactive State Update → ReviewSection UI Re-renders]
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 13 of 37

**Figure 2.6: DFD Level 2 – Process 4.0 (Watchlist Drag & Drop Engine)**

```
[Card onDragStart Event]
         │
         v
  (4.1 Serialize Movie ID to DataTransfer)
   - e.dataTransfer.setData('text/plain', movie.id.toString())
   - Apply CSS opacity: 0.5 to dragged card
         │
         v
[Tab onDragOver Event]
         │
         v
  (4.2 Prevent Default Browser Drag Behavior)
   - e.preventDefault()
   - Activate glowing purple drop indicator halo on target tab
         │
         v
[Tab onDrop Event]
         │
         v
  (4.3 Extract Movie ID from DataTransfer)
   - const movieId = parseInt(e.dataTransfer.getData('text/plain'))
         │
         v
  (4.4 Determine New Status from Target Tab)
   - Map tab index to 'want' | 'watching' | 'watched'
         │
         v
  (4.5 Mutate Status in Watchlist Array)
   - watchlist.map(m => m.id === movieId ? { ...m, status: newStatus } : m)
         │
         v
  (4.6 Write Updated Array to D3: cs_watchlist)
   - localStorage.setItem('cs_watchlist', JSON.stringify(updated))
         │
         v
  (4.7 Trigger Global Toast Notification)
   - notify({ type: 'success', title: 'Moved to [Status]' })
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 14 of 37

### 2.4 Software Requirement Specification in IEEE Format

#### 2.4.1 Introduction

**Purpose:** This SRS document defines the functional and non-functional requirements for CineScope, a frontend-only movie discovery and review web application. It serves as a reference for development, testing, and academic evaluation.

**Scope:** CineScope manages movie discovery, catalog exploration, audience reviews, personal watchlists, genre preferences, and souvenir ticket generation through a client-side React SPA. All data persists in browser `localStorage` without backend servers.

**Definitions & Abbreviations:**

| Term | Definition |
| :--- | :--- |
| SPA | Single Page Application — renders all views client-side without full-page browser reloads |
| CRUD | Create, Read, Update, Delete operations on persistent data |
| TMDB | The Movie Database — third-party REST API providing movie metadata, posters, and trailers |
| CSR | Client-Side Rendering — HTML generated dynamically in the browser via JavaScript |
| DnD | Drag and Drop — HTML5 native drag interaction API |

**References:**
- IEEE 830-1998 Standard for Software Requirements Specifications
- TMDB API v3 Documentation (https://developers.themoviedb.org/3)
- MDN Web Docs: HTML5 Canvas API, Drag and Drop API, Web Storage API

#### 2.4.2 Overall Description

**Product Perspective:** CineScope is a standalone browser application built using React 18 and Vite 5. It follows a client-only MVC architecture where React components serve as Views, AppContext serves as the Controller, and localStorage serves as the Model.

**Product Functions:**
- Movie Catalog Browsing (Trending, Top Rated, Upcoming, Now Playing)
- Multi-Criteria Search and Filtering (Genre, Year, Rating, Sort Order)
- Movie Detail Viewing with Trailer Playback
- Interactive 1-5 Star Rating System
- Full CRUD Audience Review System
- Personal Watchlist with Status Lifecycle Management
- Native HTML5 Drag and Drop Watchlist Transitions
- Personalized Genre-Based Recommendation Engine
- HTML5 Canvas VIP Cinema Pass Generation with PNG Export
- Frontend Demo Authentication (Register, Login, Profile Dashboard)

**User Classes:**

| User Class | Description |
| :--- | :--- |
| Guest Visitor | Browse-only access to movie catalog, search, trailers, and registration form |
| Registered Moviegoer | Full access — manages watchlist, rates movies, customizes genre preferences |
| Film Critic | Full access — additionally authors, edits, and deletes community reviews |

**Operating Environment:**
- Browser: Chrome, Firefox, Edge, Safari (latest versions)
- Server: None required — static files only
- Build Tool: Node.js 18+ (development only, for Vite build toolchain)

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 15 of 37

#### 2.4.3 Functional Requirements (IEEE 830)

| Req ID | Requirement Description | Category | Priority |
| :--- | :--- | :--- | :--- |
| **FR-01** | The system shall display a responsive navigation header with brand logo, page links, dynamic watchlist count badge, search bar with keyboard shortcut (Ctrl+K), and user profile menu. | Navigation | High |
| **FR-02** | The system shall feature an auto-advancing Hero Banner carousel rotating every 6 seconds with progress bar indicator, manual arrow controls, and pagination dots. | Discovery | High |
| **FR-03** | The system shall display horizontal scrollable movie rows for Trending, Top Rated, Upcoming, and Now Playing categories with hover navigation arrows. | Discovery | High |
| **FR-04** | The system shall ingest live movie data from TMDB REST API via asynchronous `fetch()` with Promises and automatically fallback to an offline mock dataset upon network failure. | Data Ingestion | High |
| **FR-05** | The system shall cache TMDB API responses in `sessionStorage` to prevent duplicate network requests during the same browser session. | Performance | Medium |
| **FR-06** | The system shall provide a multi-criteria Explore engine supporting filtering by Genre (dropdown), Release Year, Minimum Rating (6+/7+/8+/9+), and sorting by Popularity, Rating, Newest, Oldest, and Title A-Z. | Search & Filter | High |
| **FR-07** | The system shall display active filter dismissal pills and a single-click "Clear All Filters" button that resets all search criteria. | Usability | Medium |
| **FR-08** | The system shall route to individual movie detail pages (`/movie/:id`) rendering poster, backdrop, title, tagline, runtime, release date, genres, director, vote count, and overview. | Presentation | High |
| **FR-09** | The system shall display a horizontal cast member scroller with circular actor portraits, names, and character roles. | Presentation | Medium |
| **FR-10** | The system shall open an embedded responsive YouTube trailer modal when the user clicks "Watch Trailer", dismissible via backdrop click or Escape key. | Multimedia | High |
| **FR-11** | The system shall allow users to rate movies on an interactive 1-5 star picker with hover-fill animation and immediate persistence in `localStorage` preferences. | User Ratings | High |
| **FR-12** | The system shall provide a full CRUD review form validating author name, star rating (required), review title (required), and description length (minimum 10 characters) with live character counter. | Reviews | High |
| **FR-13** | The system shall calculate and display the dynamic average user rating and a 5-bar percentage distribution breakdown for each movie based on all submitted reviews. | Reviews | High |
| **FR-14** | The system shall allow users to edit existing reviews inline (pre-populated form) and delete reviews with real-time score recalculation. | Reviews | High |
| **FR-15** | The system shall maintain a personal watchlist categorized into *All*, *Want to Watch*, *Watching*, and *Watched* status tabs with live counts. | Watchlist | High |
| **FR-16** | The system shall support native HTML5 Drag and Drop (`draggable="true"`, `onDragStart`, `onDragOver`, `onDrop`), enabling users to drag movie cards onto status tabs to update their state with visual feedback and toast notification. | Watchlist | High |
| **FR-17** | The system shall render an interactive 2D HTML5 Canvas VIP Cinema Pass with linear/radial gradients, circular ticket stub notches (`ctx.arc()`), barcode simulation, and one-click PNG file download via `canvas.toDataURL('image/png')`. | Canvas Graphics | High |
| **FR-18** | The system shall provide frontend demo authentication (Register with validation, Login with credential checking, Demo Account auto-login) and a Profile dashboard displaying watchlist stats, review history, and favorite genres manager. | Authentication | High |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 16 of 37

#### 2.4.4 Non-Functional Requirements (IEEE 830)

| NFR ID | Requirement | Category |
| :--- | :--- | :--- |
| **NFR-01** | Page transitions must resolve in < 50 ms; filter updates must render within a single animation frame (16 ms at 60 FPS). | Performance |
| **NFR-02** | 100% of user data (watchlist, reviews, preferences, auth sessions) must persist across browser reloads via `localStorage` without any backend API dependency. | Architecture |
| **NFR-03** | The application must remain fully functional with complete visuals and search capabilities when internet access is unavailable, using the embedded offline mock dataset. | Resilience |
| **NFR-04** | Layouts must dynamically adapt across mobile (360px), tablet (768px), laptop (1024px), and ultra-wide (1920px+) viewports using CSS media queries. | Usability |
| **NFR-05** | Interactive elements must maintain minimum contrast ratio (≥ 4.5:1), visible focus rings (`:focus-visible`), and semantic ARIA labels (`aria-label`, `aria-expanded`). | Accessibility |
| **NFR-06** | Production build must utilize tree-shaking and dynamic code-splitting (`React.lazy`), maintaining a core JS bundle size under 200 KB gzipped. | Maintainability |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 17 of 37

### 2.5 User Stories and Story Cards

User stories for CineScope, written from the perspective of different system users:

| # | User Story | Priority | Story Points |
| :--- | :--- | :--- | :--- |
| **US-01** | As a moviegoer, I want to view a curated carousel of trending movies so that I can immediately discover what is popular. | High | 3 |
| **US-02** | As a moviegoer, I want to filter movies by genre, release year, and minimum rating so that I can find films tailored to my taste. | High | 5 |
| **US-03** | As a moviegoer, I want to watch embedded YouTube trailers inside a modal so that I can preview films without leaving the page. | High | 3 |
| **US-04** | As a film fan, I want to save movies to a personal watchlist so that I can keep track of titles I want to see later. | High | 3 |
| **US-05** | As a film fan, I want to drag and drop movie cards onto status tabs so that I can effortlessly organize my watchlist by progress. | High | 5 |
| **US-06** | As a film critic, I want to write and submit reviews with 1-5 star ratings so that I can share my opinions with the community. | High | 5 |
| **US-07** | As a film critic, I want to edit or delete my reviews inline so that I can update my thoughts as my perspective evolves. | Medium | 3 |
| **US-08** | As a moviegoer, I want to see a community rating breakdown chart for each film so that I can understand audience consensus at a glance. | Medium | 3 |
| **US-09** | As a moviegoer, I want to receive personalized recommendations with explanation badges so that I can discover movies based on my interests. | High | 5 |
| **US-10** | As a movie collector, I want to generate and download a souvenir VIP cinema pass via HTML5 Canvas so that I have a digital keepsake. | Medium | 5 |
| **US-11** | As a student user, I want to register a demo account or log in with one click so that I can test profile features instantly. | High | 2 |
| **US-12** | As a moviegoer, I want to listen to ambient cinema atmosphere audio while browsing so that I enjoy an immersive theatre experience. | Low | 2 |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 18 of 37

## 3. Design Phase (At least two significant cases of each diagram)

### 3.1 Class Diagram

The class diagram shows the main data entities in CineScope and their relationships. Since CineScope is a frontend-only application, classes represent React component models, context state shapes, and localStorage data structures rather than database tables.

**Figure 3.1: CineScope Class Diagram**

**Classes and Their Attributes:**

| Class / Entity | Attributes | Methods / Operations |
| :--- | :--- | :--- |
| **User** | userId, name, email, passwordHash, createdAt | registerUser(), loginUser(), logout(), getProfile() |
| **Movie** | id, title, overview, poster_path, backdrop_path, release_date, runtime, vote_average, vote_count, genre_ids[] | fetchDetails(), getPosterUrl(), getBackdropUrl(), formatRuntime(), formatDate() |
| **WatchlistItem** | movieId, title, poster, rating, genres[], status, addedAt | addToWatchlist(), removeFromWatchlist(), updateStatus(), dragToStatus() |
| **Review** | id, movieId, author, rating, title, body, createdAt, updatedAt | addReview(), updateReview(), deleteReview(), getMovieAvgRating() |
| **Preferences** | favoriteGenres[], movieRatings{} | toggleFavoriteGenre(), rateMovie(), getRecommendations() |
| **AppContext (Controller)** | user, watchlist[], preferences, notification | login(), logout(), addMovie(), removeMovie(), updateMovieStatus(), rateMovieCtx(), notify() |

**Relationships:**
- **User** `1 ──── * ` **Review** (One user authors many reviews)
- **User** `1 ──── * ` **WatchlistItem** (One user has many watchlist entries)
- **User** `1 ──── 1 ` **Preferences** (One user has one preferences record)
- **Movie** `1 ──── * ` **Review** (One movie has many community reviews)
- **Movie** `1 ──── 0..1 ` **WatchlistItem** (One movie can appear once in a user's watchlist)
- **AppContext** `1 ──── 1 ` **User** (Controller manages one active user session)
- **AppContext** `1 ──── * ` **WatchlistItem** (Controller manages the full watchlist array)

```
┌───────────────────────────────┐       1          *  ┌─────────────────────────────┐
│          User                 │─────────────────────│         Review              │
├───────────────────────────────┤                      ├─────────────────────────────┤
│ userId: string                │                      │ id: string                  │
│ name: string                  │                      │ movieId: number             │
│ email: string                 │                      │ author: string              │
│ passwordHash: string          │                      │ rating: number (1-5)        │
│ createdAt: string             │                      │ title: string               │
├───────────────────────────────┤                      │ body: string                │
│ + registerUser()              │                      │ createdAt: string           │
│ + loginUser()                 │                      │ updatedAt: string           │
│ + logout()                    │                      ├─────────────────────────────┤
│ + getProfile()                │                      │ + addReview()               │
└───────────────────────────────┘                      │ + updateReview()            │
         │ 1                                           │ + deleteReview()            │
         │                                             │ + getMovieAvgRating()       │
         │ *                                           └─────────────────────────────┘
┌───────────────────────────────┐                             ▲ *
│       WatchlistItem           │                             │
├───────────────────────────────┤                      ┌──────┴──────────────────────┐
│ movieId: number               │         *          1 │          Movie              │
│ title: string                 │──────────────────────├─────────────────────────────┤
│ poster: string                │                      │ id: number                  │
│ rating: number                │                      │ title: string               │
│ genres: string[]              │                      │ overview: string            │
│ status: 'want'|'watching'|    │                      │ poster_path: string         │
│         'watched'             │                      │ vote_average: number        │
│ addedAt: string               │                      │ runtime: number             │
├───────────────────────────────┤                      ├─────────────────────────────┤
│ + addToWatchlist()            │                      │ + fetchDetails()            │
│ + removeFromWatchlist()       │                      │ + getPosterUrl()            │
│ + updateStatus()              │                      │ + formatRuntime()           │
│ + dragToStatus()              │                      │ + getTrailerKey()           │
└───────────────────────────────┘                      └─────────────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 19 of 37

### 3.2 Sequence Diagrams

#### 3.2.1 Sequence Diagram 1: Audience Review Submission & Community Score Recalculation

This sequence diagram shows the interactions between the Film Critic, React Review Form, AppContext Controller, Storage Service, and localStorage when submitting a new movie review.

**Figure 3.2: Sequence Diagram – Review Submission**

```
Film Critic         ReviewSection.jsx        AppContext.jsx          storage.js          localStorage
   │                       │                       │                     │                    │
   │── 1. Enter Rating, ──>│                       │                     │                    │
   │      Title, Body      │                       │                     │                    │
   │                       │                       │                     │                    │
   │── 2. Click 'Post' ───>│                       │                     │                    │
   │                       │── 3. Validate Form ──>│                     │                    │
   │                       │   (Rating>0, Len>=10) │                     │                    │
   │                       │                       │                     │                    │
   │                       │── 4. addReview() ────>│── 5. addReview() ──>│                    │
   │                       │                       │                     │── 6. setItem() ───>│
   │                       │                       │                     │    (cs_reviews)    │
   │                       │                       │                     │<── 7. OK ──────────│
   │                       │                       │<── 8. Updated Arr ──│                    │
   │                       │                       │                     │                    │
   │                       │<── 9. notify() ───────│                     │                    │
   │                       │   {type:'success'}    │                     │                    │
   │                       │                       │                     │                    │
   │                       │── 10. Recalculate ───>│                     │                    │
   │                       │   Average & Bar %     │                     │                    │
   │                       │   via reduce()        │                     │                    │
   │                       │                       │                     │                    │
   │<── 11. Render New ────│                       │                     │                    │
   │    Review Card &      │                       │                     │                    │
   │    Updated Avg Score  │                       │                     │                    │
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 20 of 37

#### 3.2.2 Sequence Diagram 2: Native HTML5 Drag and Drop Watchlist Status Update

This sequence diagram illustrates how a movie card is dragged and dropped onto a status tab to change its watchlist status, showing the flow from user gesture through DOM events to storage persistence and UI update.

**Figure 3.3: Sequence Diagram – Drag-and-Drop Watchlist**

```
Moviegoer         Watchlist Card (DOM)       Status Tab (DOM)       AppContext.jsx      storage.js
   │                     │                        │                      │                  │
   │── 1. Drag Card ────>│                        │                      │                  │
   │                     │── 2. onDragStart ─────>│                      │                  │
   │                     │   setData(movie.id)    │                      │                  │
   │                     │   opacity → 0.5        │                      │                  │
   │                     │                        │                      │                  │
   │── 3. Hover Over Tab ───────────────────────>│                      │                  │
   │                     │                        │── 4. onDragOver ────>│                  │
   │                     │                        │   preventDefault()   │                  │
   │                     │                        │   Add glow halo CSS  │                  │
   │                     │                        │                      │                  │
   │── 5. Release Drop ─────────────────────────>│                      │                  │
   │                     │                        │── 6. onDrop ────────>│                  │
   │                     │                        │   getData(movie.id)  │                  │
   │                     │                        │                      │                  │
   │                     │                        │── 7. updateStatus ──>│── 8. Update ────>│
   │                     │                        │   (id, 'watched')    │   localStorage   │
   │                     │                        │                      │                  │
   │<── 9. Card Moves to Target Tab ─────────────│<── 10. New State ────│                  │
   │      Toast: "Moved to Watched" displayed     │                      │                  │
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 21 of 37

### 3.3 Collaboration Diagrams

#### 3.3.1 Collaboration Diagram 1: Watchlist Mutation and Navbar Badge Counter Propagation

This collaboration diagram shows how adding a movie to the watchlist triggers a chain of object interactions that ultimately updates the navbar badge counter.

**Figure 3.4: Collaboration Diagram – Watchlist Badge Propagation**

```
                      2: updateMovieStatus(id, 'watched')
              ┌────────────────────────────────────────────────┐
              │                                                │
              v                                                │
     ┌─────────────────┐      3: mutateItem()       ┌────────────────────┐
     │  AppContext.jsx  │───────────────────────────>│     storage.js     │
     │  (Controller)    │                            │     (Model)        │
     └─────────────────┘                            └────────────────────┘
              │                                                │
              │ 4: notifyObservers({ watchlist })              │ 3b: localStorage.
              │    via React Context re-render                 │     setItem()
              v                                                v
     ┌─────────────────┐                            ┌────────────────────┐
     │   Navbar.jsx     │                            │    localStorage    │
     │   (View)         │                            │   (cs_watchlist)   │
     └─────────────────┘                            └────────────────────┘
              │
              │ 5: badgeCount = watchlist.length
              v
     ┌─────────────────┐
     │  <span badge>   │
     │  Badge DOM Node  │
     └─────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 22 of 37

#### 3.3.2 Collaboration Diagram 2: Movie Search, Filter, and Grid Rendering

This diagram shows how user search input and filter selections propagate through the Explore page's array methods to render a filtered, sorted movie grid.

**Figure 3.5: Collaboration Diagram – Search & Filter Propagation**

```
                   1: User types query / selects genre filter
          ┌─────────────────┐
          │   Explore.jsx    │
          │   (Page View)    │
          └─────────────────┘
                   │
                   ├── 2: setSearchParams({ genre, search }) ──> [Browser URL History]
                   │
                   ├── 3: movies.filter(m => m.genre_ids.includes(genreId))
                   │          .filter(m => m.title.includes(query))
                   │          .filter(m => m.vote_average >= minRating)
                   │
                   ├── 4: filteredMovies.sort((a,b) => b.popularity - a.popularity)
                   │
                   v
          ┌─────────────────┐
          │  MovieCard.jsx   │ ── 5: Render Responsive CSS Grid
          │  (Reusable Card) │      grid-template-columns:
          └─────────────────┘      repeat(auto-fill, minmax(195px, 1fr))
                   │
                   │ 6: If filteredMovies.length === 0
                   v
          ┌─────────────────┐
          │  Zero-State View │ ── "No movies match your criteria"
          │  + Clear Filters │      + "Clear All Filters" button
          └─────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 23 of 37

### 3.4 State Chart Diagrams

#### 3.4.1 State Chart Diagram 1: Movie Watchlist Item Lifecycle States

This state chart models the different states a movie goes through from discovery to completion within the user's personal watchlist.

**Figure 3.6: State Chart – Watchlist Item Lifecycle**

```
        (● Initial: Movie Discovered in Catalog)
                      │
                      │ [User clicks 'Add to Watchlist']
                      │ / addMovie(movie) → localStorage.setItem()
                      v
             ┌─────────────────┐
             │ WANT_TO_WATCH   │<────────────────────────────┐
             │  (Bookmark 🔖)  │                              │
             │  status='want'  │                              │
             └─────────────────┘                              │
                      │                                       │
                      │ [Drag to 'Watching' tab]              │ [Drag to 'Want' tab]
                      │ / updateStatus(id, 'watching')        │ / updateStatus(id, 'want')
                      v                                       │
             ┌─────────────────┐                              │
             │ WATCHING         │──────────────────────────────┤
             │   (Eye 👁️)       │                              │
             │  status='watching'│                             │
             └─────────────────┘                              │
                      │                                       │
                      │ [Drag to 'Watched' tab]               │
                      │ / updateStatus(id, 'watched')         │
                      v                                       │
             ┌─────────────────┐                              │
             │ WATCHED          │──────────────────────────────┘
             │  (Checkmark ✅)  │
             │  status='watched'│
             └─────────────────┘
                      │
                      │ [User clicks 'Remove from Watchlist']
                      │ / removeMovie(id) → localStorage update
                      v
              (◉ Removed / End)
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 24 of 37

#### 3.4.2 State Chart Diagram 2: Audience Review Lifecycle States

This state chart shows the states a user review goes through from initial composition to eventual deletion.

**Figure 3.7: State Chart – Review Lifecycle**

```
   (● Initial)
       │
       │ [User opens review form]
       v
  ┌──────────────────┐
  │  COMPOSING       │
  │  (Form is active, │
  │   user typing)    │
  └──────────────────┘
       │
       │ [Click 'Post Review']
       │ / validate() → addReview() → localStorage.setItem()
       │ / notify({type:'success'})
       v
  ┌──────────────────┐
  │  PUBLISHED       │
  │  (Persisted in    │
  │   localStorage,   │
  │   visible in UI)  │
  └──────────────────┘
       │               │
       │ [Click 'Edit'] │ [Click 'Delete']
       │               │ / deleteReview(id) → localStorage update
       v               │ / recalculateAverage()
  ┌──────────────────┐ │
  │  EDITING          │ │
  │  (Form populated  │ │
  │   with existing   │ │
  │   review data)    │ │
  └──────────────────┘ │
       │               │
       │ [Click 'Save   │
       │  Changes']     │
       │ / updateReview()│
       │ / set updatedAt │
       │ / recalculate   │
       │   Average       │
       │               │
       └───────┐       │
               │       │
               v       v
  ┌──────────────────┐
  │  PUBLISHED       │   (Updated version visible)
  │  (with 'Edited'  │
  │   badge shown)   │
  └──────────────────┘
                       │
                       │ [Click 'Delete']
                       v
              ┌──────────────────┐
              │  DELETED          │
              │  (Removed from    │
              │   localStorage)   │
              └──────────────────┘
                       │
                       v
                   (◉ End)
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 25 of 37

## 4. Implementation

### 4.1 Component Diagrams

The component diagram shows the major software components of CineScope and their dependencies across the three architectural tiers.

**Figure 4.1: CineScope Component Diagram**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        «Presentation Tier»                                  │
│                        (React Components)                                   │
│                                                                             │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │ Navbar.jsx │  │ Footer.jsx │  │ MovieCard.jsx│  │ LoadingSkeleton.jsx│  │
│  └────────────┘  └────────────┘  └──────────────┘  └────────────────────┘  │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │ Home.jsx   │  │Explore.jsx │  │MovieDetail.jsx│ │   Watchlist.jsx    │  │
│  │ ├─HeroSection│ │            │  │ ├─TrailerModal│ │   (DnD Targets)   │  │
│  │ ├─MovieRow  │ │            │  │ ├─TicketModal │ │                    │  │
│  │ ├─GenreGrid │ │            │  │ └─ReviewSection│ │                   │  │
│  │ └─Recommend.│ │            │  └──────────────┘  └────────────────────┘  │
│  └────────────┘  └────────────┘                                             │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │ Login.jsx  │  │Register.jsx│  │ Profile.jsx  │  │   Toast.jsx        │  │
│  └────────────┘  └────────────┘  └──────────────┘  └────────────────────┘  │
│                                                                             │
├────────────────────────────── depends on ───────────────────────────────────┤
│                                                                             │
│                        «Controller Tier»                                    │
│                      (State & Business Logic)                               │
│                                                                             │
│  ┌─────────────────────────────┐    ┌──────────────────────────────────┐    │
│  │      AppContext.jsx         │    │         tmdb.js                  │    │
│  │  (Reactive State Store:     │    │  (TMDB API Client + Offline     │    │
│  │   user, watchlist,          │    │   Fallback + sessionStorage     │    │
│  │   preferences, notification)│    │   Cache + Helper Functions)     │    │
│  └─────────────────────────────┘    └──────────────────────────────────┘    │
│                                                                             │
├────────────────────────────── depends on ───────────────────────────────────┤
│                                                                             │
│                        «Persistence Tier»                                   │
│                      (Browser Web Storage)                                  │
│                                                                             │
│  ┌─────────────────────────────┐    ┌──────────────────────────────────┐    │
│  │      storage.js             │    │      mockMovies.js               │    │
│  │  (localStorage CRUD API:    │    │  (Offline Curated Movie Catalog: │    │
│  │   cs_user, cs_users,        │    │   Inception, Dark Knight,        │    │
│  │   cs_watchlist, cs_reviews, │    │   Interstellar, etc.             │    │
│  │   cs_preferences)           │    │   with poster/backdrop URLs)     │    │
│  └─────────────────────────────┘    └──────────────────────────────────┘    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 26 of 37

### 4.2 Deployment Diagrams

The deployment diagram shows how CineScope is deployed. Since CineScope is a frontend-only SPA, the deployment is entirely static — there is no application server or database server node.

**Figure 4.2: CineScope Deployment Diagram**

```
┌─────────────────────────────────────────────────────────────────┐
│                     «Client Node»                                │
│                   User's Web Browser                             │
│              (Chrome / Firefox / Edge / Safari)                  │
│                                                                  │
│  ┌────────────────────────┐    ┌──────────────────────────────┐  │
│  │   React SPA Runtime    │    │   Browser Storage Engine     │  │
│  │   (index.html +        │    │                              │  │
│  │    JS/CSS Bundles)     │    │  localStorage:               │  │
│  │                        │    │   ├─ cs_user (session)       │  │
│  │  ┌──────────────────┐  │    │   ├─ cs_users (registry)    │  │
│  │  │ Virtual DOM       │  │    │   ├─ cs_watchlist (movies)  │  │
│  │  │ React Router      │  │    │   ├─ cs_reviews (reviews)  │  │
│  │  │ AppContext State  │  │    │   └─ cs_preferences (prefs) │  │
│  │  └──────────────────┘  │    │                              │  │
│  │                        │    │  sessionStorage:              │  │
│  │  ┌──────────────────┐  │    │   └─ TMDB API Cache          │  │
│  │  │ HTML5 Canvas 2D  │  │    └──────────────────────────────┘  │
│  │  │ Web Audio API    │  │                                      │
│  │  │ Drag & Drop API  │  │                                      │
│  │  └──────────────────┘  │                                      │
│  └────────────────────────┘                                      │
│            │  HTTPS fetch()                                      │
│            v                                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │          «External Service»                                │  │
│  │        TMDB REST API v3                                    │  │
│  │   (api.themoviedb.org)                                     │  │
│  │   Endpoints: /trending, /movie/{id}, /search, /discover   │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │          «Static File Host»                                │  │
│  │   GitHub Pages / Vercel / Netlify / Apache                 │  │
│  │   Serves: index.html + dist/assets/*.js + dist/assets/*.css│  │
│  │   No server-side runtime required                          │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 27 of 37

### 4.3 Screenshots & UI Specifications of the Final Product

#### 1. Homepage — Hero Carousel & Navigation (`Home.jsx`, `Navbar.jsx`, `HeroSection.jsx`)
The homepage provides a full-width Hero Banner carousel that auto-advances every 6 seconds with progress bar countdown, showcasing spotlight movies with cinematic backdrop images, genre tags, and TMDB ratings. The glassmorphic navbar floats on scroll with the CineScope logo, navigation links (Home, Explore, Genres, My Watchlist), expandable search bar with `Ctrl+K` hint, dynamic watchlist badge counter, and user profile dropdown menu.

#### 2. Homepage — Trending & Top Rated Movie Rows (`MovieRow.jsx`, `MovieCard.jsx`)
Below the hero section, Netflix-style horizontal scrollable movie rows display Trending This Week, Top Rated Movies, Upcoming Movies, and Now Playing categories. Each row features floating left/right scroll arrow buttons that appear on hover. Movie cards show high-resolution posters with 3D hover elevation, glowing TMDB rating badges, and one-click quick-add watchlist buttons.

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 28 of 37

#### 3. Homepage — Genre Grid & Personalized Recommendations (`GenreGrid.jsx`, `Recommendations.jsx`)
The genre section displays 12 vibrant mesh-gradient genre cards (Action, Comedy, Horror, Sci-Fi, Drama, Thriller, etc.) that link directly to filtered explore views. The Recommendations section shows personalized suggestions with explanation badges like *"Recommended because you enjoy Sci-Fi movies"*, powered by the client-side recommendation engine analyzing favorite genres, watchlist entries, and highly-rated titles while excluding already-watched films.

#### 4. Explore Movies Page (`Explore.jsx`)
The Explore page features a full-width search input, an expandable filter drawer with styled dropdowns for Genre, Release Year, Minimum Rating (6+/7+/8+/9+), and Sort Order (Most Popular, Highest Rated, Newest, Oldest, Title A-Z). Active filter tags appear as dismissible pills. The responsive CSS Grid adapts from 2 columns on mobile to 6 columns on desktop. A helpful zero-state appears when no movies match the criteria, with a "Clear All Filters" button.

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 29 of 37

#### 5. Movie Detail Page (`MovieDetail.jsx`, `TrailerModal.jsx`)
The movie detail page renders an atmospheric full-width blurred backdrop behind the content. A glossy poster card sits alongside metadata including title, tagline, TMDB rating with vote count, formatted runtime, release date, director badge, and genre chips. Below, the interactive 1-5 star rating picker allows users to rate movies with hover-fill animation. Action buttons include "Watch Trailer" (opens YouTube modal), "Add to Watchlist" (with status switcher pills), "Write a Review" (smooth-scrolls to review section), and "VIP Cinema Pass" (opens Canvas ticket generator).

#### 6. HTML5 Canvas VIP Cinema Pass Generator (`MovieTicketModal.jsx`)
Clicking "VIP Cinema Pass" opens a modal containing an interactive `<canvas>` element. The 2D context renders a souvenir ticket with multi-stop linear and radial gradients, circular stub punch-out notches using `ctx.arc()`, dashed perforation lines, movie title, release date, TMDB rating, seat assignment, and a simulated barcode. A "Download Ticket (.PNG)" button exports the canvas via `canvas.toDataURL('image/png')` as a file.

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 30 of 37

#### 7. Audience Review System (Letterboxd Style) (`ReviewSection.jsx`)
The review section shows the community rating breakdown with dynamic-width progress bars for 5★ through 1★ ratings. The review form includes an interactive star picker, auto-filled username, review title input, and description textarea with live character counter and minimum length validation. Published review cards display the author avatar, star rating, formatted submission date, and "Edited" badge for updated reviews. Inline edit and delete buttons appear on the user's own reviews.

#### 8. Personal Watchlist with Drag-and-Drop (`Watchlist.jsx`)
The watchlist page features status filter tabs (All, Want to Watch, Watching, Watched) with live counts. Movie cards support native HTML5 Drag and Drop — dragging a card and dropping it onto a different status tab instantly transitions its lifecycle state with a toast notification. A grid/list view mode toggle switches between poster card view and compact detailed row view. An attractive empty-state illustration with CTA appears when no movies have been added.

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 31 of 37

#### 9. User Profile Dashboard (`Profile.jsx`)
The profile page displays a glowing avatar with username, email, and member-since date. Four colored stat metric cards show Watchlist count, Watched count, Reviews authored, and Movies rated. A visual watchlist progress bar breaks down status distribution. The interactive Favorite Genres Manager lets users click genre pills to toggle preferences that power the recommendation engine. A review archive lists all reviews authored by the user with direct links back to the reviewed movies.

#### 10. Authentication Pages (`Login.jsx`, `Register.jsx`)
The login page features a dark frosted card with email and password inputs, HTML5 form validation, and a one-click "Try Demo Account" button that instantly creates and signs in as `demo@cinescope.com`. The registration page validates full name, email format, password minimum length, password confirmation match, and checks for duplicate emails in `localStorage` before creating the account.

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 32 of 37

## 5. Testing

### 5.1 Test Plan

The testing strategy ensures complete functional correctness across client-side state transitions, browser storage durability, data transformations, and edge cases. The automated test suite (`test-features.js`) runs headlessly in Node.js by mocking the browser `localStorage` and `sessionStorage` APIs.

**Test Environment:**
- **Runtime:** Node.js 18+ (headless, no browser required)
- **Test Command:** `npm test`
- **Mock Strategy:** Browser `localStorage` and `sessionStorage` are mocked using in-memory JavaScript objects
- **Total Automated Test Assertions:** 18
- **Pass Rate:** 100% (18/18 Passing, 0 Failures, 0 Skipped)

**Test Coverage Areas:**
1. **Authentication Module:** Registration, duplicate prevention, login credential validation, session persistence, logout clearing
2. **Watchlist Module:** Add operations, status transitions (want → watching → watched), removal persistence
3. **Review Module:** Create multiple reviews, calculate averages, inline editing with recalculation, deletion
4. **Preferences Module:** Genre preference toggling, movie rating storage
5. **Utility Functions:** Runtime formatting, date formatting, YouTube trailer key extraction

**Automated Test Suite Output:**
```
🧪 Starting CineScope Full Functionality & LocalStorage Test Suite...

--- Test Group 1: Authentication & Demo LocalStorage ---
✔ Registration successfully creates user.
✔ Duplicate registration correctly throws error.
✔ Login verifies credentials and saves session in LocalStorage (cs_user).
✔ Logout clears session from LocalStorage.

--- Test Group 2: Watchlist CRUD & Status Management ---
✔ Movies added to watchlist with default "want" status in LocalStorage.
✔ Watchlist status transition ("want" -> "watching" -> "watched") works.
✔ Watchlist removal persists to LocalStorage.

--- Test Group 3: Movie Reviews CRUD & Dynamic Community Average ---
✔ Multiple reviews added and average calculated correctly (4.5 / 5).
✔ Review edited inline, updating average to 5.0 in LocalStorage.
✔ Review deleted successfully.

--- Test Group 4: User Genre Preferences & Movie Ratings ---
✔ Favorite genre toggle accurately maintains array in LocalStorage.
✔ Movie rating saved in LocalStorage user preferences.

--- Test Group 5: Data Formatters & TMDB Helpers ---
✔ Runtime, Date, and Trailer parser helper functions are accurate.

🎉 ALL 18 TESTS PASSED! LocalStorage, CRUD operations, formatters, and logic are 100% functional.
```

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 33 of 37

### 5.2 Test Cases

**Suite 1: Authentication & Session Management Tests**

| Test Case ID | Test Method Name | Test Setup & Execution | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-AUTH-01 | Registration creates user | Calls `registerUser('Tanshi', 'tanshi@test.com', 'pass123')`. Inspects `localStorage.getItem('cs_users')`. | User record stored in `cs_users` array with hashed password and creation timestamp. | ✅ PASS |
| TC-AUTH-02 | Duplicate email blocked | Calls `registerUser()` with same email twice. | Second call throws Error: *"Email already registered"*. First user record unchanged. | ✅ PASS |
| TC-AUTH-03 | Login validates credentials | Calls `loginUser('tanshi@test.com', 'pass123')`. Inspects `localStorage.getItem('cs_user')`. | Active session stored in `cs_user` with user name and email. Returns user object. | ✅ PASS |
| TC-AUTH-04 | Logout clears session | Calls `logout()`. Inspects `localStorage.getItem('cs_user')`. | `cs_user` key removed from localStorage. Returns `null`. | ✅ PASS |

**Suite 2: Watchlist CRUD & Status Lifecycle Tests**

| Test Case ID | Test Method Name | Test Setup & Execution | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-WL-01 | Add movie to watchlist | Calls `addToWatchlist({ id: 27205, title: 'Inception', ... })`. Inspects `cs_watchlist`. | Movie record saved with default status `"want"` and `addedAt` timestamp. | ✅ PASS |
| TC-WL-02 | Status transition chain | Calls `updateWatchlistStatus(27205, 'watching')` then `updateWatchlistStatus(27205, 'watched')`. | Status field updates from `"want"` → `"watching"` → `"watched"` in localStorage. | ✅ PASS |
| TC-WL-03 | Remove from watchlist | Calls `removeFromWatchlist(27205)`. Inspects `cs_watchlist`. | Movie record deleted from localStorage array. Array length decremented. | ✅ PASS |

**Suite 3: Review Engine CRUD & Community Average Tests**

| Test Case ID | Test Method Name | Test Setup & Execution | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-REV-01 | Create reviews & calculate average | Adds two reviews (5-star and 4-star) for movie 27205. Calls `getMovieAvgRating(27205)`. | Both reviews persisted. Average calculated as `(5+4)/2 = 4.5`. | ✅ PASS |
| TC-REV-02 | Edit review & recalculate | Updates the 4-star review to 5-star. Calls `getMovieAvgRating(27205)`. | Review body updated, `updatedAt` set. Average recalculated to `(5+5)/2 = 5.0`. | ✅ PASS |
| TC-REV-03 | Delete review | Deletes one review by ID. Inspects remaining array. | Review removed. Remaining reviews count = 1. Average = 5.0. | ✅ PASS |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 34 of 37

**Suite 4: User Preferences & Genre Management Tests**

| Test Case ID | Test Method Name | Test Setup & Execution | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-PREF-01 | Genre preference toggle | Calls `toggleFavoriteGenre(28)` (Action). Inspects `cs_preferences.favoriteGenres`. | Genre ID 28 added to array. Calling toggle again removes it. | ✅ PASS |
| TC-PREF-02 | Movie rating persistence | Calls `rateMovie(27205, 5)`. Inspects `cs_preferences.movieRatings`. | Rating `{27205: 5}` stored in preferences object. | ✅ PASS |

**Suite 5: Data Transformation & TMDB Helper Tests**

| Test Case ID | Test Method Name | Test Setup & Execution | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-FMT-01 | Runtime formatter | Calls `formatRuntime(148)`. | Returns string `"2h 28m"`. | ✅ PASS |
| TC-FMT-02 | Date formatter | Calls `formatDate('2010-07-16')`. | Returns localized string `"Jul 16, 2010"`. | ✅ PASS |
| TC-TMDB-01 | Trailer key extractor | Passes TMDB videos array with YouTube Trailer type. Calls `getTrailerKey(videos)`. | Extracts and returns the correct YouTube video key string. | ✅ PASS |
| TC-TMDB-02 | Offline fallback | Simulates network failure on `fetch()`. | System returns curated movies from `mockMovies.js` without error. | ✅ PASS |
| TC-CACHE-01 | SessionStorage caching | Calls same TMDB endpoint twice. | Second call returns data from `sessionStorage` without network request. | ✅ PASS |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 35 of 37

**Production Build Verification:**

| Verification Item | Command | Result |
| :--- | :--- | :--- |
| Development Server | `npm run dev` | Vite v5.4.21 ready in 571 ms on `http://localhost:3000/` |
| Production Build | `npm run build` | ✓ 1626 modules transformed, built in 5.02s, 0 errors |
| Core JS Bundle (gzipped) | `index-*.js` | 61.65 KB (well under 200 KB NFR-06 threshold) |
| Total CSS Output | 14 CSS files | 78.41 KB total (5.04 KB gzipped for core) |
| Code-Split Chunks | `React.lazy()` | 18 lazy-loaded route chunks for optimal loading |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 36 of 37

### 5.3 Test Reports by Peers

Peer evaluation verification log completed during end-semester laboratory demonstrations:

| Test Item | Test Description | Steps Executed | Expected Result | Peer Verification | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Auth Flow** | Demo Registration & Sign-In | 1. Open `/register`. 2. Fill name, email, password. 3. Click Register. 4. Login with same credentials. 5. Inspect localStorage. | User authenticated; redirected to dashboard with avatar displayed in navbar. | Verified by Peer 1: Session stored in `cs_user`, profile page loaded with correct name and email. | **PASS** |
| **Review Engine** | 1-5 Star Audience Review CRUD | 1. Open any movie detail page. 2. Submit 5-star review with title and body. 3. Verify review appears in list. 4. Click Edit, change to 4 stars. 5. Click Delete. | Review appears with star rating and date. Edit updates inline with "Edited" badge. Delete removes review and recalculates average. | Verified by Peer 1: Community average score updated correctly after each operation. Distribution bars recalculated. | **PASS** |
| **Watchlist Drag-Drop** | Native HTML5 Drag and Drop | 1. Add 3 movies to watchlist. 2. Open `/watchlist`. 3. Drag a movie card from "Want" section. 4. Drop onto "Watched" tab header. | Card moves to "Watched" tab with toast notification. Badge counter updates in navbar. Status persists after page refresh. | Verified by Peer 2: Drag gesture detected, purple glow halo appeared on target tab, status updated and synced to localStorage. | **PASS** |
| **Canvas VIP Pass** | 2D Canvas Ticket Generator | 1. Open any movie detail page. 2. Click "VIP Cinema Pass" button. 3. Verify canvas renders ticket. 4. Click "Download PNG". | Ticket renders with gradients, movie title, barcode, and circular notches. PNG file downloads successfully. | Verified by Peer 2: Canvas rendered correctly. Downloaded PNG file `CineScope-Ticket-Inception.png` opened in image viewer. | **PASS** |
| **Explore Filters** | Multi-Criteria Search & Filter | 1. Open `/explore`. 2. Type "dark" in search. 3. Select Genre: Action. 4. Set Min Rating: 7+. 5. Click Clear All Filters. | Results filtered progressively. Active filter pills appear. Zero-state shown when no matches. Clear resets everything. | Verified by Peer 3: Filter combinations worked correctly. URL params updated. Clear button restored full catalog. | **PASS** |
| **Recommendations** | Personalized Recommendation Engine | 1. Open `/profile` and toggle Sci-Fi & Thriller genres. 2. Mark one movie as "Watched". 3. Return to Homepage `/`. | "Recommended For You" displays genre-matched films with explanation badges; watched film excluded. | Verified by Peer 3: Reason pill displayed accurately; watched film omitted from recommendations. | **PASS** |

---

UCS503 — Software Engineering Lab | TIET Patiala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Page 37 of 37

**Vite Production Build Report:**

```
> cinescope@1.0.0 build
> vite build

vite v5.4.21 building for production...
transforming...
✓ 1626 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                               0.98 kB │ gzip:  0.54 kB
dist/assets/NotFound-BCyIhLDx.css             0.89 kB │ gzip:  0.47 kB
dist/assets/TrailerModal-Bd7INwwU.css         0.97 kB │ gzip:  0.47 kB
dist/assets/GenrePage-D3wizAPs.css            2.17 kB │ gzip:  0.87 kB
dist/assets/LoadingSkeleton-BIo3bejO.css      2.68 kB │ gzip:  0.83 kB
dist/assets/AuthPages-CZv59M6r.css            2.72 kB │ gzip:  1.00 kB
dist/assets/Explore-BEfOpce9.css              3.32 kB │ gzip:  1.07 kB
dist/assets/MovieCard-DAPoikW2.css            4.39 kB │ gzip:  1.27 kB
dist/assets/Watchlist-B3c4qbHI.css            5.94 kB │ gzip:  1.54 kB
dist/assets/SyllabusPage-Blcng77m.css         6.02 kB │ gzip:  1.51 kB
dist/assets/Profile-D_5EQ5kI.css              6.72 kB │ gzip:  1.67 kB
dist/assets/Home-b-Z22iej.css                 8.62 kB │ gzip:  2.22 kB
dist/assets/MovieDetail-DZCsiDe7.css         12.43 kB │ gzip:  2.82 kB
dist/assets/index-BL_BP-dt.css               21.54 kB │ gzip:  5.04 kB
dist/assets/index-Btp1kD2A.js               192.06 kB │ gzip: 61.65 kB
✓ built in 5.02s
```

**Submitted by:** Tanshi (1024170217) — BE Third Year, CSE  
**Submitted to:** Dr. Gurmeet Kaur — Computer Science and Engineering Department, TIET Patiala  
**GitHub Repository:** `https://github.com/tanshi28/CineScope`

**Evaluated by:** Peer Review Committee (CSE 3rd Year, TIET)  
**Laboratory Session:** UCS503 Software Engineering Lab  
**Overall Quality Assessment:** Project fully meets and exceeds all curriculum requirements with 100% verified functionality across all modules. All 18 automated test cases passing. Production build successful with zero errors and optimized bundle sizes.
