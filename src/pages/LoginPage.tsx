import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AppRole } from '../types';
import { Mail, Lock, Calendar, Eye, EyeOff, Zap, Shield, Star } from 'lucide-react';

interface Props { onLogin: (role: AppRole) => void; }

export default function LoginPage({ onLogin }: Props) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<AppRole>('employee');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
    navigate('/otp');
  };

  const handleSocial = (provider: string) => {
    console.log('Social login:', provider);
    onLogin(role);
    navigate('/otp');
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-card">
          {/* Logo */}
          <div style={{ marginBottom: 32 }}>
            <div className="logo" style={{ fontSize: '1.6rem', marginBottom: 8 }}>
              <span className="logo-text">Dashboard</span>
              <span className="logo-accent">Wiz</span>
              <span className="logo-star">✦</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>AI-Powered Job Matching Platform</p>
          </div>

          <h1 className="auth-title">
            {mode === 'login' ? 'Welcome back 👋' : 'Create your account'}
          </h1>
          <p className="auth-subtitle">
            {mode === 'login' ? 'Sign in to continue to your dashboard' : 'Join thousands finding their ideal career match'}
          </p>

          {/* Social buttons */}
          <button className="social-btn" onClick={() => handleSocial('google')}>
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          <button className="social-btn" onClick={() => handleSocial('linkedin')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            Continue with LinkedIn
          </button>
          <button className="social-btn" onClick={() => handleSocial('apple')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--text-primary)"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            Continue with Apple
          </button>

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">or use email</span>
            <div className="divider-line" />
          </div>

          {/* Role selector */}
          <div style={{ marginBottom: 20 }}>
            <p className="form-label">I am a...</p>
            <div className="role-selector">
              <div
                className={`role-card ${role === 'employee' ? 'selected' : ''}`}
                onClick={() => setRole('employee')}
              >
                <div className="role-card-icon">👤</div>
                <div className="role-card-label">Job Seeker</div>
                <div className="role-card-desc">Find your next role</div>
              </div>
              <div
                className={`role-card ${role === 'employer' ? 'selected' : ''}`}
                onClick={() => setRole('employer')}
              >
                <div className="role-card-icon">🏢</div>
                <div className="role-card-label">Employer</div>
                <div className="role-card-desc">Hire top talent</div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  style={{ paddingLeft: 42 }}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="form-input"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Choose a password"
                  style={{ paddingLeft: 42, paddingRight: 42 }}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    className="form-input"
                    type="date"
                    style={{ paddingLeft: 42 }}
                    value={dob}
                    onChange={e => setDob(e.target.value)}
                  />
                </div>
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'var(--font-primary)' }}
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-hero">
          <div className="auth-hero-badge">
            <Zap size={14} /> AI-Powered Matching
          </div>
          <h2 className="auth-hero-title">
            Your next great<br /><span>opportunity</span><br />starts here
          </h2>
          <p className="auth-hero-desc">
            Dashboard Wiz uses AI to verify your skills, match you with top employers, and put your profile in front of the right people — automatically.
          </p>
          <div className="auth-features">
            <div className="auth-feature">
              <div className="auth-feature-icon" style={{ background: 'rgba(99,102,241,0.15)' }}>
                <Shield size={18} color="var(--accent-primary)" />
              </div>
              <span className="auth-feature-text">Multi-step verification ensures only top talent is shown</span>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon" style={{ background: 'rgba(16,185,129,0.15)' }}>
                <Zap size={18} color="var(--accent-emerald)" />
              </div>
              <span className="auth-feature-text">AI extracts skills from your CV & LinkedIn automatically</span>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon" style={{ background: 'rgba(6,182,212,0.15)' }}>
                <Star size={18} color="var(--accent-cyan)" />
              </div>
              <span className="auth-feature-text">80%+ match score required — no misaligned applications</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
