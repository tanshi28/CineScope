import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Film } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

export default function Login() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setErrors({ general: err.message });
    }
    setLoading(false);
  };

  const handleDemo = async () => {
    setLoading(true);
    try {
      await login('demo@cinescope.com', 'Demo1234!');
      navigate('/');
    } catch {
      try {
        await register({ name: 'Alex Mercer', email: 'demo@cinescope.com', password: 'Demo1234!' });
        navigate('/');
      } catch (err) {
        setErrors({ general: err.message });
      }
    }
    setLoading(false);
  };

  return (
    <main className="auth-page page">
      <div className="auth-card">
        <div className="auth-card__logo">
          <span>🎬</span>
          <span>CineScope</span>
        </div>
        <h1 className="auth-card__title">Welcome Back</h1>
        <p className="auth-card__subtitle">Sign in to your cinematic universe</p>

        <div className="auth-demo-banner">
          <span>⚠️ Demo Project</span>
          This app uses LocalStorage for auth — not for production use.
        </div>

        {errors.general && <div className="auth-error">{errors.general}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="auth-input-wrap">
              <Mail size={16} className="auth-input-icon" />
              <input
                type="email"
                className={`form-input auth-input ${errors.email ? 'form-input--error' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                autoComplete="email"
                required
              />
            </div>
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="auth-input-wrap">
              <Lock size={16} className="auth-input-icon" />
              <input
                type={showPwd ? 'text' : 'password'}
                className={`form-input auth-input ${errors.password ? 'form-input--error' : ''}`}
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                autoComplete="current-password"
                required
              />
              <button type="button" className="auth-pwd-toggle" onClick={() => setShowPwd((v) => !v)}>
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="form-error">{errors.password}</p>}
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <button className="btn btn-outline auth-demo-btn" onClick={handleDemo} disabled={loading}>
          <Film size={16} /> Try Demo Account
        </button>

        <p className="auth-card__switch">
          Don't have an account? <Link to="/register">Join CineScope</Link>
        </p>
      </div>
    </main>
  );
}
