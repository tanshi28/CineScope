import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Toast from './components/common/Toast';
import { useApp } from './context/AppContext';
import LoadingSpinner from './components/common/LoadingSpinner';

const Home       = lazy(() => import('./pages/Home'));
const Explore    = lazy(() => import('./pages/Explore'));
const MovieDetail= lazy(() => import('./pages/MovieDetail'));
const Watchlist  = lazy(() => import('./pages/Watchlist'));
const Profile    = lazy(() => import('./pages/Profile'));
const Login      = lazy(() => import('./pages/Login'));
const Register   = lazy(() => import('./pages/Register'));
const GenrePage  = lazy(() => import('./pages/GenrePage'));
const SyllabusPage = lazy(() => import('./pages/SyllabusPage'));
const NotFound   = lazy(() => import('./pages/NotFound'));

const ProtectedRoute = ({ children }) => {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
};

export default function App() {
  const { notification } = useApp();
  return (
    <>
      <Navbar />
      {notification && <Toast notification={notification} />}
      <Suspense fallback={<LoadingSpinner full />}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/explore"    element={<Explore />} />
          <Route path="/genres"     element={<GenrePage />} />
          <Route path="/syllabus"   element={<SyllabusPage />} />
          <Route path="/movie/:id"  element={<MovieDetail />} />
          <Route path="/login"      element={<Login />} />
          <Route path="/register"   element={<Register />} />
          <Route path="/watchlist"  element={<Watchlist />} />
          <Route path="/profile"    element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="*"           element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}
