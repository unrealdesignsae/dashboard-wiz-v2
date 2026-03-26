import { useState, useMemo } from 'react';
import { Search, MapPin, Clock, Briefcase, Star } from 'lucide-react';
import { MOCK_JOBS } from '../data/mockData';

export default function EmployeeDashboard() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [expanded, setExpanded] = useState<number | null>(null);

  const filters = ['All', 'Full-time', 'Remote', 'Hybrid'];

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

  return (
    <div className="emp-dash-page">
      <div className="emp-dash-container">
        <div className="emp-dash-header">
          <h1 className="emp-dash-title">Your Matched Jobs ✦</h1>
          <p className="emp-dash-subtitle">Showing jobs with ≥80% match to your verified profile</p>
        </div>

        {/* Stats */}
        <div className="emp-stats-row">
          <div className="emp-stat-card">
            <div className="emp-stat-value">{jobs.length}</div>
            <div className="emp-stat-label">Active Matches</div>
          </div>
          <div className="emp-stat-card">
            <div className="emp-stat-value">{avgMatch}%</div>
            <div className="emp-stat-label">Avg. Match Score</div>
          </div>
          <div className="emp-stat-card">
            <div className="emp-stat-value">3</div>
            <div className="emp-stat-label">Applications Sent</div>
          </div>
          <div className="emp-stat-card">
            <div className="emp-stat-value">1</div>
            <div className="emp-stat-label">Interviews Pending</div>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" />
            <input
              className="filter-input"
              placeholder="Search by job title, company, or skill..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {filters.map(f => (
            <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        {jobs.length > 0 ? (
          <div className="jobs-grid">
            {jobs.map(job => (
              <div key={job.id} className="job-card" onClick={() => setExpanded(expanded === job.id ? null : job.id)}>
                <div className="job-card-header">
                  <div className="company-logo" style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)' }}>
                    {job.logo}
                  </div>
                  <div className={`match-badge ${job.matchScore >= 90 ? 'high' : 'medium'}`}>
                    <Star size={12} /> {job.matchScore}% Match
                  </div>
                </div>
                <div className="job-title">{job.title}</div>
                <div className="company-name">{job.company}</div>
                <div className="job-tags">
                  {job.skills.slice(0, 3).map((s, i) => <span key={i} className="job-tag">{s}</span>)}
                </div>
                <div className="job-meta">
                  <div className="job-meta-item"><MapPin size={12} />{job.location}</div>
                  <div className="job-meta-item"><Briefcase size={12} />{job.remote}</div>
                  <div className="job-meta-item"><Clock size={12} />{job.posted}</div>
                </div>
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="job-salary">{job.salary}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{job.type}</span>
                </div>

                {expanded === job.id && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-subtle)', animation: 'slideUp 0.3s ease' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>{job.description}</p>
                    <button
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={e => { e.stopPropagation(); alert('Application submitted! (Preview mode)'); }}
                    >
                      Apply Now
                    </button>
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
      </div>
    </div>
  );
}
