import { useState, useMemo } from 'react';
import { Search, SortDesc, Users, ArrowUpRight } from 'lucide-react';
import { MOCK_CANDIDATES } from '../data/mockData';

export default function EmployerDashboard() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'desc' | 'asc'>('desc');
  const [expanded, setExpanded] = useState<number | null>(null);

  const candidates = useMemo(() => {
    return MOCK_CANDIDATES
      .filter(c => c.matchScore >= 80)
      .filter(c => {
        if (!search) return true;
        const t = search.toLowerCase();
        return c.name.toLowerCase().includes(t) || c.role.toLowerCase().includes(t) || c.skills.some(s => s.toLowerCase().includes(t));
      })
      .sort((a, b) => sort === 'desc' ? b.matchScore - a.matchScore : a.matchScore - b.matchScore);
  }, [search, sort]);

  const avgScore = candidates.length
    ? Math.round(candidates.reduce((a, b) => a + b.matchScore, 0) / candidates.length)
    : 0;

  const getColor = (score: number) => score >= 90 ? 'high' : 'medium';

  const renderRing = (score: number) => {
    const r = 18; const circ = 2 * Math.PI * r;
    const offset = circ - (score / 100) * circ;
    return (
      <div className="match-ring">
        <svg viewBox="0 0 44 44">
          <circle className="match-ring-bg" cx="22" cy="22" r={r} />
          <circle className={`match-ring-fill ${getColor(score)}`} cx="22" cy="22" r={r} strokeDasharray={circ} strokeDashoffset={offset} />
        </svg>
        <span className="match-pct">{score}%</span>
      </div>
    );
  };

  return (
    <div className="employer-dash-page">
      <div className="employer-dash-container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Candidate Pool ✦</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginTop: 4 }}>
              Showing candidates with ≥80% match score only
            </p>
          </div>
          <div className="dashboard-stats">
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">{MOCK_CANDIDATES.length}</div>
              <div className="dashboard-stat-label">Total Applied</div>
            </div>
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">{candidates.length}</div>
              <div className="dashboard-stat-label">Qualified</div>
            </div>
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">{avgScore}%</div>
              <div className="dashboard-stat-label">Avg Match</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar" style={{ marginBottom: 24 }}>
          <div className="filter-input-wrap" style={{ flex: 1, minWidth: 200 }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              className="filter-input"
              placeholder="Search by name, role, or skill..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setSort(s => s === 'desc' ? 'asc' : 'desc')}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <SortDesc size={14} />
            {sort === 'desc' ? 'Highest First' : 'Lowest First'}
          </button>
        </div>

        {/* Candidates */}
        {candidates.length > 0 ? (
          <div className="candidates-grid">
            {candidates.map(c => (
              <div key={c.id} className="candidate-card" onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                <div className="candidate-header">
                  <div className="candidate-avatar">{c.avatar}</div>
                  <div>
                    <div className="candidate-name">{c.name}</div>
                    <div className="candidate-role">{c.role}</div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    style={{ marginLeft: 'auto', color: 'var(--text-muted)', transform: expanded === c.id ? 'rotate(90deg)' : 'none', transition: 'var(--transition)' }}
                  />
                </div>

                <div className="candidate-match">
                  {renderRing(c.matchScore)}
                  <div className="match-details">
                    <div className="match-label">Overall Match</div>
                    <div className={`match-value ${getColor(c.matchScore)}`}>{c.matchScore}% Match</div>
                  </div>
                </div>

                <div className="candidate-skills">
                  {c.skills.map((s, i) => <span key={i} className="candidate-skill">{s}</span>)}
                </div>

                {expanded === c.id && (
                  <div style={{ animation: 'slideUp 0.3s ease' }}>
                    <div className="candidate-scores">
                      {[
                        { label: 'CV', value: c.scores.cv },
                        { label: 'LinkedIn', value: c.scores.linkedin },
                        { label: 'Certs', value: c.scores.certificates },
                        { label: 'Test', value: c.scores.assessment },
                        { label: 'Interview', value: c.scores.interview },
                      ].map((s, i) => (
                        <div key={i} className="candidate-score-item">
                          <div className="candidate-score-val">{s.value}%</div>
                          <div className="candidate-score-lbl">{s.label}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
                      <div className="data-item" style={{ padding: 12 }}>
                        <p className="data-label">Experience</p>
                        <p className="data-value" style={{ fontSize: '0.875rem' }}>{c.experience}</p>
                      </div>
                      <div className="data-item" style={{ padding: 12 }}>
                        <p className="data-label">Education</p>
                        <p className="data-value" style={{ fontSize: '0.875rem' }}>{c.education}</p>
                      </div>
                      <div className="data-item" style={{ padding: 12, gridColumn: 'span 2' }}>
                        <p className="data-label">Salary Expectation</p>
                        <p className="data-value" style={{ fontSize: '0.875rem' }}>{c.salary}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); alert('Invitation sent! (Preview mode)'); }}>
                        Invite to Interview
                      </button>
                      <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); alert('Profile saved! (Preview mode)'); }}>
                        Save Profile
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Users size={48} />
            <h3>No Matching Candidates</h3>
            <p>{search ? 'Try a different search.' : 'No candidates meet the 80% threshold yet.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
