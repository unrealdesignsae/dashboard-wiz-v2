import { useState, useMemo } from 'react';
import { Search, MapPin, Clock, Briefcase, Star, Bell, Bookmark, TrendingUp, ChevronRight, CheckCircle, XCircle, Eye, Send, Filter, Heart, ExternalLink, Zap, Shield, Users, Calendar } from 'lucide-react';
import { MOCK_JOBS, MOCK_USER, EMPLOYEE_NOTIFICATIONS, EMPLOYEE_APPLICATIONS, EMPLOYEE_SAVED_JOBS, EMPLOYEE_ACTIVITY, EMPLOYEE_SKILL_SCORES } from '../data/mockData';

type Tab = 'jobs' | 'applications' | 'saved' | 'notifications';
type JobView = 'grid' | 'list';

export default function EmployeeDashboard() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<Tab>('jobs');
  const [jobView, setJobView] = useState<JobView>('grid');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showProfile, setShowProfile] = useState(true);
  const [savedJobIds, setSavedJobIds] = useState<number[]>(EMPLOYEE_SAVED_JOBS.map(j => j.id));

  const filters = ['All', 'Full-time', 'Remote', 'Hybrid', 'On-site'];
  const unreadCount = EMPLOYEE_NOTIFICATIONS.filter(n => !n.read).length;

  const jobs = useMemo(() => {
    return MOCK_JOBS
      .filter(j => j.matchScore >= 80)
      .filter(j => {
        if (filter !== 'All') return j.type === filter || j.remote === filter;
        return true;
      })
      .filter(j => {
        if (!search) return true;
        const t = search.toLowerCase();
        return j.title.toLowerCase().includes(t) || j.company.toLowerCase().includes(t) || j.skills.some(s => s.toLowerCase().includes(t));
      });
  }, [search, filter]);

  const avgMatch = jobs.length ? Math.round(jobs.reduce((a, b) => a + b.matchScore, 0) / jobs.length) : 0;

  const toggleSave = (jobId: number) => {
    setSavedJobIds(prev => prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]);
  };

  const statusConfig = {
    applied: { label: 'Applied', color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    reviewed: { label: 'Under Review', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
    interview: { label: 'Interview', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    rejected: { label: 'Not Selected', color: '#f43f5e', bg: 'rgba(244,63,94,0.1)' },
  };

  const notifIcon = (type: string) => {
    switch (type) {
      case 'match': return <Star size={14} />;
      case 'interview': return <Calendar size={14} />;
      case 'application': return <Eye size={14} />;
      default: return <Bell size={14} />;
    }
  };

  const renderProfileSidebar = () => (
    <div className="dash-sidebar">
      {/* Profile Card */}
      <div className="sidebar-profile-card">
        <div className="sidebar-avatar">{MOCK_USER.avatar}</div>
        <h3 className="sidebar-name">{MOCK_USER.name}</h3>
        <p className="sidebar-role">{MOCK_USER.currentRole}</p>
        <div className="sidebar-badges">
          {MOCK_USER.verifiedBadge && (
            <span className="verified-pill"><Shield size={12} /> Verified</span>
          )}
          <span className="location-pill"><MapPin size={12} /> {MOCK_USER.location}</span>
        </div>

        {/* Profile Completion */}
        <div className="profile-complete-wrap">
          <div className="profile-complete-header">
            <span>Profile Strength</span>
            <span className="profile-complete-pct">{MOCK_USER.profileCompleteness}%</span>
          </div>
          <div className="profile-complete-bar">
            <div className="profile-complete-fill" style={{ width: `${MOCK_USER.profileCompleteness}%` }} />
          </div>
        </div>
      </div>

      {/* Skill Scores */}
      <div className="sidebar-section">
        <h4 className="sidebar-section-title"><Zap size={14} /> Your Skill Scores</h4>
        <div className="skill-bars">
          {EMPLOYEE_SKILL_SCORES.map((s, i) => (
            <div key={i} className="skill-bar-item">
              <div className="skill-bar-header">
                <span>{s.skill}</span>
                <span className="skill-bar-pct">{s.score}%</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: `${s.score}%`, animationDelay: `${i * 0.1}s` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="sidebar-section">
        <h4 className="sidebar-section-title"><Clock size={14} /> Recent Activity</h4>
        <div className="activity-timeline">
          {EMPLOYEE_ACTIVITY.slice(0, 5).map((a, i) => (
            <div key={i} className="activity-item">
              <div className="activity-dot" />
              <div className="activity-content">
                <p className="activity-text">{a.action}</p>
                <span className="activity-date">{a.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStatsBar = () => (
    <div className="dash-stats-bar">
      <div className="dash-stat-item">
        <div className="dash-stat-icon" style={{ background: 'rgba(99,102,241,0.15)' }}><Briefcase size={18} color="var(--accent-primary)" /></div>
        <div><div className="dash-stat-val">{jobs.length}</div><div className="dash-stat-lbl">Matched Jobs</div></div>
      </div>
      <div className="dash-stat-item">
        <div className="dash-stat-icon" style={{ background: 'rgba(16,185,129,0.15)' }}><TrendingUp size={18} color="var(--accent-emerald)" /></div>
        <div><div className="dash-stat-val">{avgMatch}%</div><div className="dash-stat-lbl">Avg. Match</div></div>
      </div>
      <div className="dash-stat-item">
        <div className="dash-stat-icon" style={{ background: 'rgba(6,182,212,0.15)' }}><Send size={18} color="var(--accent-cyan)" /></div>
        <div><div className="dash-stat-val">{EMPLOYEE_APPLICATIONS.length}</div><div className="dash-stat-lbl">Applications</div></div>
      </div>
      <div className="dash-stat-item">
        <div className="dash-stat-icon" style={{ background: 'rgba(245,158,11,0.15)' }}><Users size={18} color="var(--accent-amber)" /></div>
        <div><div className="dash-stat-val">{EMPLOYEE_APPLICATIONS.filter(a => a.status === 'interview').length}</div><div className="dash-stat-lbl">Interviews</div></div>
      </div>
    </div>
  );

  const renderJobsTab = () => (
    <>
      {/* Filters */}
      <div className="dash-toolbar">
        <div className="filter-input-wrap" style={{ flex: 1 }}>
          <Search size={16} color="var(--text-muted)" />
          <input className="filter-input" placeholder="Search jobs by title, company, or skill..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-chips">
          {filters.map(f => (
            <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="view-toggle">
          <button className={`view-btn ${jobView === 'grid' ? 'active' : ''}`} onClick={() => setJobView('grid')}>▦</button>
          <button className={`view-btn ${jobView === 'list' ? 'active' : ''}`} onClick={() => setJobView('list')}>☰</button>
        </div>
      </div>

      {/* Jobs */}
      {jobs.length > 0 ? (
        <div className={jobView === 'grid' ? 'jobs-grid' : 'jobs-list'}>
          {jobs.map(job => (
            <div key={job.id} className={`job-card-v2 ${expanded === job.id ? 'expanded' : ''}`}>
              {job.urgency === 'high' && <div className="job-urgency">🔥 Urgently Hiring</div>}
              <div className="job-card-top">
                <div className="company-logo-v2" style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)' }}>
                  {job.logo}
                </div>
                <div className="job-card-info">
                  <div className="job-title-v2">{job.title}</div>
                  <div className="company-name-v2">{job.company}</div>
                </div>
                <div className="job-card-actions">
                  <button className={`save-btn ${savedJobIds.includes(job.id) ? 'saved' : ''}`} onClick={e => { e.stopPropagation(); toggleSave(job.id); }}>
                    <Heart size={16} fill={savedJobIds.includes(job.id) ? 'var(--accent-rose)' : 'none'} color={savedJobIds.includes(job.id) ? 'var(--accent-rose)' : 'var(--text-muted)'} />
                  </button>
                  <div className={`match-score-pill ${job.matchScore >= 90 ? 'excellent' : 'good'}`}>
                    <Star size={12} /> {job.matchScore}%
                  </div>
                </div>
              </div>

              <div className="job-chip-row">
                {job.skills.map((s, i) => <span key={i} className="job-chip">{s}</span>)}
              </div>

              <div className="job-meta-v2">
                <span><MapPin size={13} /> {job.location}</span>
                <span><Briefcase size={13} /> {job.remote}</span>
                <span><Clock size={13} /> {job.posted}</span>
                <span><Users size={13} /> {job.teamSize} team</span>
              </div>

              <div className="job-card-bottom">
                <span className="job-salary-v2">{job.salary}</span>
                <button className="btn btn-sm btn-secondary" onClick={(e) => { e.stopPropagation(); setExpanded(expanded === job.id ? null : job.id); }}>
                  {expanded === job.id ? 'Less' : 'Details'} <ChevronRight size={14} style={{ transform: expanded === job.id ? 'rotate(90deg)' : 'none', transition: '0.2s' }} />
                </button>
              </div>

              {expanded === job.id && (
                <div className="job-expanded" style={{ animation: 'slideUp 0.3s ease' }}>
                  <p className="job-desc">{job.description}</p>
                  {job.benefits && (
                    <div className="job-benefits">
                      <span className="benefits-label">Benefits:</span>
                      {job.benefits.map((b, i) => <span key={i} className="benefit-tag">{b}</span>)}
                    </div>
                  )}
                  <div className="job-apply-row">
                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); alert('Application submitted! (Preview mode)'); }}>
                      <Send size={16} /> Apply Now
                    </button>
                    <button className="btn btn-ghost" onClick={e => { e.stopPropagation(); }}>
                      <ExternalLink size={16} /> View Full
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Briefcase size={48} />
          <h3>No matching jobs found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </>
  );

  const renderApplicationsTab = () => (
    <div className="applications-section">
      <div className="section-header">
        <h3>Application Tracker</h3>
        <span className="section-count">{EMPLOYEE_APPLICATIONS.length} total</span>
      </div>
      <div className="app-pipeline">
        {(['applied', 'reviewed', 'interview', 'rejected'] as const).map(status => {
          const apps = EMPLOYEE_APPLICATIONS.filter(a => a.status === status);
          const config = statusConfig[status];
          return (
            <div key={status} className="pipeline-column">
              <div className="pipeline-header" style={{ borderColor: config.color }}>
                <span className="pipeline-dot" style={{ background: config.color }} />
                <span>{config.label}</span>
                <span className="pipeline-count">{apps.length}</span>
              </div>
              {apps.map(app => (
                <div key={app.id} className="app-card">
                  <div className="app-card-logo">{app.logo}</div>
                  <div className="app-card-info">
                    <div className="app-card-title">{app.jobTitle}</div>
                    <div className="app-card-company">{app.company}</div>
                  </div>
                  <div className="app-card-meta">
                    <span className="app-card-match">{app.matchScore}%</span>
                    <span className="app-card-date">{app.appliedDate}</span>
                  </div>
                </div>
              ))}
              {apps.length === 0 && <div className="pipeline-empty">No applications</div>}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="notif-section">
      <div className="section-header">
        <h3>Notifications</h3>
        <button className="btn btn-ghost btn-sm">Mark all as read</button>
      </div>
      <div className="notif-list">
        {EMPLOYEE_NOTIFICATIONS.map(n => (
          <div key={n.id} className={`notif-item ${n.read ? '' : 'unread'}`}>
            <div className="notif-icon-wrap">{notifIcon(n.type)}</div>
            <div className="notif-content">
              <p className="notif-text">{n.text}</p>
              <span className="notif-time">{n.time}</span>
            </div>
            {!n.read && <div className="notif-dot" />}
          </div>
        ))}
      </div>
    </div>
  );

  const renderSavedTab = () => (
    <div className="saved-section">
      <div className="section-header">
        <h3>Saved Jobs</h3>
        <span className="section-count">{savedJobIds.length} saved</span>
      </div>
      <div className="jobs-grid">
        {MOCK_JOBS.filter(j => savedJobIds.includes(j.id)).map(job => (
          <div key={job.id} className="job-card-v2">
            <div className="job-card-top">
              <div className="company-logo-v2" style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)' }}>{job.logo}</div>
              <div className="job-card-info">
                <div className="job-title-v2">{job.title}</div>
                <div className="company-name-v2">{job.company}</div>
              </div>
              <div className={`match-score-pill ${job.matchScore >= 90 ? 'excellent' : 'good'}`}>
                <Star size={12} /> {job.matchScore}%
              </div>
            </div>
            <div className="job-meta-v2">
              <span><MapPin size={13} /> {job.location}</span>
              <span><Briefcase size={13} /> {job.remote}</span>
            </div>
            <div className="job-card-bottom">
              <span className="job-salary-v2">{job.salary}</span>
              <button className="btn btn-primary btn-sm" onClick={() => alert('Applied! (Preview)')}><Send size={14} /> Apply</button>
            </div>
          </div>
        ))}
        {savedJobIds.length === 0 && (
          <div className="empty-state"><Bookmark size={48} /><h3>No saved jobs</h3><p>Save jobs to revisit them later.</p></div>
        )}
      </div>
    </div>
  );

  return (
    <div className="dashboard-layout">
      {showProfile && renderProfileSidebar()}

      <div className="dash-main">
        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-text">
            <h1 className="welcome-title">Welcome back, {MOCK_USER.name.split(' ')[0]} ✦</h1>
            <p className="welcome-sub">You have <strong>{unreadCount}</strong> unread notifications and <strong>{jobs.length}</strong> new job matches today.</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowProfile(p => !p)}>
            {showProfile ? 'Hide Profile' : 'Show Profile'}
          </button>
        </div>

        {renderStatsBar()}

        {/* Tab Nav */}
        <div className="dash-tabs">
          <button className={`dash-tab ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>
            <Briefcase size={16} /> Jobs
          </button>
          <button className={`dash-tab ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => setActiveTab('applications')}>
            <Send size={16} /> Applications
            <span className="tab-badge">{EMPLOYEE_APPLICATIONS.length}</span>
          </button>
          <button className={`dash-tab ${activeTab === 'saved' ? 'active' : ''}`} onClick={() => setActiveTab('saved')}>
            <Bookmark size={16} /> Saved
          </button>
          <button className={`dash-tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <Bell size={16} /> Notifications
            {unreadCount > 0 && <span className="tab-badge alert">{unreadCount}</span>}
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'jobs' && renderJobsTab()}
          {activeTab === 'applications' && renderApplicationsTab()}
          {activeTab === 'saved' && renderSavedTab()}
          {activeTab === 'notifications' && renderNotificationsTab()}
        </div>
      </div>
    </div>
  );
}
