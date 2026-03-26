import { Link, useNavigate } from 'react-router-dom';
import type { AppRole } from '../types';
import { LogOut } from 'lucide-react';

interface Props { role: AppRole; }

export default function AppHeader({ role }: Props) {
  const navigate = useNavigate();
  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-text">Dashboard</span>
          <span className="logo-accent">Wiz</span>
          <span className="logo-star">✦</span>
        </Link>
        <nav className="header-nav">
          {role === 'employee' && (
            <Link to="/employee/dashboard" className="active">My Jobs</Link>
          )}
          {role === 'employer' && (
            <Link to="/employer/dashboard" className="active">Candidates</Link>
          )}
        </nav>
        <div className="header-user">
          <div className="user-avatar">AJ</div>
          <span className="user-name" style={{ fontSize: '0.8rem' }}>
            {role === 'employer' ? '🏢 Employer' : '👤 Employee'}
          </span>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => navigate('/login')}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </header>
  );
}
