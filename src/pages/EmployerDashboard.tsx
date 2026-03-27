import { useState, useMemo } from 'react';
import type { ReactNode } from 'react';
import { Search, SortDesc, Users, Briefcase, TrendingUp, Clock, Star, Filter, X, CheckCircle, Eye, MessageSquare, Calendar, Award, BarChart3, UserCheck, Send, Shield } from 'lucide-react';
import { MOCK_CANDIDATES, EMPLOYER_COMPANY, EMPLOYER_PIPELINE, EMPLOYER_OPEN_ROLES, EMPLOYER_RECENT_ACTIVITY } from '../data/mockData';

type Tab = 'candidates' | 'pipeline' | 'roles' | 'analytics';
type CandidateStatus = 'all' | 'new' | 'screening' | 'interview' | 'offer';

export default function EmployerDashboard() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'desc' | 'asc'>('desc');
  const [activeTab, setActiveTab] = useState<Tab>('candidates');
  const [statusFilter, setStatusFilter] = useState<CandidateStatus>('all');
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const allSkills = useMemo(() => {
    const s = new Set<string>();
    MOCK_CANDIDATES.forEach(c => c.skills.forEach(sk => s.add(sk)));
    return Array.from(s);
  }, []);

  const candidates = useMemo(() => {
    return MOCK_CANDIDATES
      .filter(c => c.matchScore >= 80)
      .filter(c => statusFilter === 'all' || c.status === statusFilter)
      .filter(c => {
        if (selectedSkills.length === 0) return true;
        return selectedSkills.some(sk => c.skills.includes(sk));
      })
      .filter(c => {
        if (!search) return true;
        const t = search.toLowerCase();
        return c.name.toLowerCase().includes(t) || c.role.toLowerCase().includes(t) || c.skills.some(s => s.toLowerCase().includes(t));
      })
      .sort((a, b) => sort === 'desc' ? b.matchScore - a.matchScore : a.matchScore - b.matchScore);
  }, [search, sort, statusFilter, selectedSkills]);

  const avgScore = candidates.length ? Math.round(candidates.reduce((a, b) => a + b.matchScore, 0) / candidates.length) : 0;

  const getColor = (score: number) => score >= 90 ? 'high' : 'medium';

  const statusConfig: Record<string, { label: string; color: string; icon: ReactNode }> = {
    new: { label: 'New', color: '#6366f1', icon: <Star size={12} /> },
    screening: { label: 'Screening', color: '#8b5cf6', icon: <Eye size={12} /> },
    interview: { label: 'Interview', color: '#06b6d4', icon: <Calendar size={12} /> },
    offer: { label: 'Offer Sent', color: '#10b981', icon: <Send size={12} /> },
  };

  const activityIcons: Record<string, { color: string; bg: string }> = {
    success: { color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    match: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    assessment: { color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
    info: { color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
    warning: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  };

  const renderRing = (score: number, size = 48) => {
    const r = size * 0.41; const circ = 2 * Math.PI * r;
    const offset = circ - (score / 100) * circ;
    return (
      <div className="match-ring" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} style={{ width: size, height: size }}>
          <circle className="match-ring-bg" cx={size / 2} cy={size / 2} r={r} />
          <circle className={`match-ring-fill ${getColor(score)}`} cx={size / 2} cy={size / 2} r={r} strokeDasharray={circ} strokeDashoffset={offset} />
        </svg>
        <span className="match-pct" style={{ fontSize: size * 0.18 }}>{score}%</span>
      </div>
    );
  };

  const renderScoreBar = (label: string, value: number) => (
    <div className="score-bar-item">
      <div className="score-bar-header">
        <span>{label}</span><span className="score-bar-val">{value}%</span>
      </div>
      <div className="score-bar-track">
        <div className={`score-bar-fill ${value >= 90 ? 'excellent' : value >= 80 ? 'good' : 'fair'}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );

  const renderCompanyHeader = () => (
    <div className="employer-header-bar">
      <div className="employer-brand">
        <div className="employer-logo">{EMPLOYER_COMPANY.logo}</div>
        <div>
          <h1 className="employer-title">{EMPLOYER_COMPANY.name}</h1>
          <p className="employer-subtitle">{EMPLOYER_COMPANY.industry} &bull; Employer Dashboard</p>
        </div>
      </div>
      <div className="employer-quick-stats">
        <div className="qstat">
          <Briefcase size={18} color="var(--accent-primary)" />
          <div><strong>{EMPLOYER_COMPANY.openRoles}</strong><span>Open Roles</span></div>
        </div>
        <div className="qstat">
          <Users size={18} color="var(--accent-cyan)" />
          <div><strong>{EMPLOYER_COMPANY.totalApplicants}</strong><span>Applicants</span></div>
        </div>
        <div className="qstat">
          <UserCheck size={18} color="var(--accent-emerald)" />
          <div><strong>{EMPLOYER_COMPANY.hiredThisMonth}</strong><span>Hired</span></div>
        </div>
        <div className="qstat">
          <Clock size={18} color="var(--accent-amber)" />
          <div><strong>{EMPLOYER_COMPANY.avgTimeToHire}</strong><span>Avg. Time</span></div>
        </div>
      </div>
    </div>
  );

  const renderCandidatesTab = () => (
    <>
      {/* Filters Bar */}
      <div className="dash-toolbar">
        <div className="filter-input-wrap" style={{ flex: 1 }}>
          <Search size={16} color="var(--text-muted)" />
          <input className="filter-input" placeholder="Search candidates by name, role, or skill..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="status-filters">
          {(['all', 'new', 'screening', 'interview', 'offer'] as CandidateStatus[]).map(s => (
            <button key={s} className={`filter-chip ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
              {s === 'all' ? 'All' : statusConfig[s]?.label}
            </button>
          ))}
        </div>
        <button className={`btn btn-ghost btn-sm ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
          <Filter size={14} /> Skills
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setSort(s => s === 'desc' ? 'asc' : 'desc')}>
          <SortDesc size={14} /> {sort === 'desc' ? 'Highest' : 'Lowest'}
        </button>
      </div>

      {/* Skills multi-select */}
      {showFilters && (
        <div className="skills-filter-panel" style={{ animation: 'slideUp 0.2s ease' }}>
          <div className="skills-filter-chips">
            {allSkills.map(sk => (
              <button key={sk} className={`skill-filter-chip ${selectedSkills.includes(sk) ? 'active' : ''}`}
                onClick={() => setSelectedSkills(prev => prev.includes(sk) ? prev.filter(s => s !== sk) : [...prev, sk])}>
                {sk}
              </button>
            ))}
          </div>
          {selectedSkills.length > 0 && (
            <button className="clear-filters-btn" onClick={() => setSelectedSkills([])}>
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
      )}

      {/* Candidates Grid + Detail Panel */}
      <div className="candidates-layout">
        <div className="candidates-grid-v2">
          {candidates.length > 0 ? candidates.map(c => {
            const stc = statusConfig[c.status];
            return (
              <div key={c.id} className={`candidate-card-v2 ${selectedCandidate === c.id ? 'selected' : ''}`} onClick={() => setSelectedCandidate(selectedCandidate === c.id ? null : c.id)}>
                {/* Status ribbon */}
                <div className="cand-status-ribbon" style={{ background: stc?.color }}>{stc?.icon} {stc?.label}</div>

                <div className="cand-card-top">
                  <div className="cand-avatar-wrap">
                    <div className="candidate-avatar">{c.avatar}</div>
                    <div className="cand-active-dot" title={`Last active: ${c.lastActive}`} />
                  </div>
                  <div className="cand-info">
                    <div className="candidate-name">{c.name}</div>
                    <div className="candidate-role">{c.role}</div>
                    <div className="cand-meta-row">
                      <span className="cand-meta-chip">{c.location}</span>
                      <span className="cand-meta-chip">{c.availability}</span>
                    </div>
                  </div>
                  {renderRing(c.matchScore)}
                </div>

                <div className="cand-applied-for">
                  <Briefcase size={12} /> Applied for: <strong>{c.appliedFor}</strong>
                </div>

                <div className="candidate-skills">
                  {c.skills.map((s, i) => <span key={i} className="candidate-skill">{s}</span>)}
                </div>

                <div className="cand-strengths">
                  {c.topStrengths.map((s, i) => (
                    <span key={i} className="strength-tag"><Award size={10} /> {s}</span>
                  ))}
                </div>

                <div className="cand-card-footer">
                  <span className="cand-salary">{c.salary}</span>
                  <div className="cand-actions">
                    <button className="cand-action-btn" onClick={e => { e.stopPropagation(); alert('Message sent! (Preview)'); }} title="Message">
                      <MessageSquare size={14} />
                    </button>
                    <button className="cand-action-btn primary" onClick={e => { e.stopPropagation(); alert('Interview invite sent! (Preview)'); }} title="Invite to Interview">
                      <Calendar size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <Users size={48} /><h3>No matching candidates</h3><p>Try adjusting your filters.</p>
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selectedCandidate && (() => {
          const c = MOCK_CANDIDATES.find(x => x.id === selectedCandidate);
          if (!c) return null;
          return (
            <div className="cand-detail-panel" style={{ animation: 'slideUp 0.3s ease' }}>
              <div className="detail-panel-header">
                <h3>Candidate Profile</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setSelectedCandidate(null)}><X size={14} /></button>
              </div>

              <div className="detail-profile">
                <div className="detail-avatar">{c.avatar}</div>
                <h3>{c.name}</h3>
                <p className="detail-role">{c.role}</p>
                <div className="detail-badges">
                  <span className="verified-pill"><Shield size={12} /> Verified</span>
                  <span className="location-pill">{c.location}</span>
                </div>
              </div>

              <div className="detail-match-section">
                <div className="detail-match-ring">{renderRing(c.matchScore, 72)}</div>
                <div>
                  <div className="detail-match-label">Overall Match Score</div>
                  <div className={`detail-match-val ${getColor(c.matchScore)}`}>{c.matchScore}% Match</div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Score Breakdown</h4>
                {renderScoreBar('CV Analysis', c.scores.cv)}
                {renderScoreBar('LinkedIn', c.scores.linkedin)}
                {renderScoreBar('Certificates', c.scores.certificates)}
                {renderScoreBar('Assessment', c.scores.assessment)}
                {renderScoreBar('Interview', c.scores.interview)}
              </div>

              <div className="detail-section">
                <h4>Details</h4>
                <div className="detail-grid">
                  <div className="detail-item"><span className="detail-lbl">Experience</span><span className="detail-val">{c.experience}</span></div>
                  <div className="detail-item"><span className="detail-lbl">Education</span><span className="detail-val">{c.education}</span></div>
                  <div className="detail-item"><span className="detail-lbl">Availability</span><span className="detail-val">{c.availability}</span></div>
                  <div className="detail-item"><span className="detail-lbl">Salary</span><span className="detail-val">{c.salary}</span></div>
                </div>
              </div>

              <div className="detail-actions">
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => alert('Interview invite sent! (Preview)')}>
                  <Calendar size={16} /> Schedule Interview
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => alert('Message sent! (Preview)')}>
                  <MessageSquare size={16} /> Message
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    </>
  );

  const renderPipelineTab = () => (
    <div className="pipeline-section">
      <h3 className="section-title-v2">Hiring Pipeline</h3>
      <div className="pipeline-visual">
        {EMPLOYER_PIPELINE.map((stage, i) => (
          <div key={i} className="pipeline-stage">
            <div className="pipeline-stage-bar" style={{ height: `${(stage.count / 42) * 200}px`, background: stage.color, minHeight: 30 }}>
              <span className="pipeline-stage-count">{stage.count}</span>
            </div>
            <span className="pipeline-stage-label">{stage.stage}</span>
          </div>
        ))}
      </div>
      <div className="pipeline-funnel-stats">
        <div className="funnel-stat">
          <span className="funnel-label">Conversion Rate</span>
          <span className="funnel-value">4.8%</span>
        </div>
        <div className="funnel-stat">
          <span className="funnel-label">Avg. Days in Pipeline</span>
          <span className="funnel-value">14 days</span>
        </div>
        <div className="funnel-stat">
          <span className="funnel-label">Offer Acceptance</span>
          <span className="funnel-value">75%</span>
        </div>
      </div>
    </div>
  );

  const renderRolesTab = () => (
    <div className="roles-section">
      <div className="section-header">
        <h3>Open Roles</h3>
        <button className="btn btn-primary btn-sm"><Briefcase size={14} /> Post New Role</button>
      </div>
      <div className="roles-table">
        <div className="roles-table-header">
          <span>Role</span><span>Department</span><span>Applicants</span><span>Days Open</span><span>Priority</span><span>Actions</span>
        </div>
        {EMPLOYER_OPEN_ROLES.map(role => (
          <div key={role.id} className="roles-table-row">
            <span className="role-title-cell">{role.title}</span>
            <span className="role-dept-cell">{role.department}</span>
            <span className="role-app-cell"><Users size={13} /> {role.applicants}</span>
            <span className="role-days-cell"><Clock size={13} /> {role.daysOpen}d</span>
            <span className={`role-priority-cell ${role.priority}`}>{role.priority}</span>
            <span className="role-actions-cell">
              <button className="btn btn-ghost btn-sm"><Eye size={13} /> View</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="analytics-section">
      <h3 className="section-title-v2">Hiring Analytics</h3>
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-card-header">
            <BarChart3 size={18} color="var(--accent-primary)" />
            <span>Monthly Applications</span>
          </div>
          <div className="mini-chart">
            {[28, 35, 42, 38, 55, 48, 62].map((v, i) => (
              <div key={i} className="mini-bar" style={{ height: `${(v / 62) * 100}%` }}>
                <span className="mini-bar-tip">{v}</span>
              </div>
            ))}
          </div>
          <div className="chart-labels">
            {['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'].map((m, i) => <span key={i}>{m}</span>)}
          </div>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-header">
            <TrendingUp size={18} color="var(--accent-emerald)" />
            <span>Quality Metrics</span>
          </div>
          <div className="metric-list">
            <div className="metric-row"><span>Avg. Match Score</span><span className="metric-val good">{avgScore}%</span></div>
            <div className="metric-row"><span>Interview-to-Offer Rate</span><span className="metric-val good">33%</span></div>
            <div className="metric-row"><span>Avg. Assessment Score</span><span className="metric-val good">87%</span></div>
            <div className="metric-row"><span>Candidate Satisfaction</span><span className="metric-val good">4.6/5</span></div>
            <div className="metric-row"><span>Time-to-Fill (avg)</span><span className="metric-val">18 days</span></div>
          </div>
        </div>

        <div className="analytics-card full-width">
          <div className="analytics-card-header">
            <Award size={18} color="var(--accent-amber)" />
            <span>Top Sourcing Channels</span>
          </div>
          <div className="source-bars">
            {[
              { source: 'Dashboard Wiz Platform', pct: 45 },
              { source: 'Employee Referrals', pct: 25 },
              { source: 'LinkedIn', pct: 18 },
              { source: 'Job Boards', pct: 12 },
            ].map((s, i) => (
              <div key={i} className="source-bar-item">
                <div className="source-bar-label"><span>{s.source}</span><span>{s.pct}%</span></div>
                <div className="source-bar-track"><div className="source-bar-fill" style={{ width: `${s.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="employer-dash-v2">
      {renderCompanyHeader()}

      {/* Activity Feed Sidebar */}
      <div className="employer-main-layout">
        <div className="employer-content">
          {/* Tabs */}
          <div className="dash-tabs">
            <button className={`dash-tab ${activeTab === 'candidates' ? 'active' : ''}`} onClick={() => setActiveTab('candidates')}>
              <Users size={16} /> Candidates <span className="tab-badge">{candidates.length}</span>
            </button>
            <button className={`dash-tab ${activeTab === 'pipeline' ? 'active' : ''}`} onClick={() => setActiveTab('pipeline')}>
              <TrendingUp size={16} /> Pipeline
            </button>
            <button className={`dash-tab ${activeTab === 'roles' ? 'active' : ''}`} onClick={() => setActiveTab('roles')}>
              <Briefcase size={16} /> Open Roles <span className="tab-badge">{EMPLOYER_OPEN_ROLES.length}</span>
            </button>
            <button className={`dash-tab ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
              <BarChart3 size={16} /> Analytics
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'candidates' && renderCandidatesTab()}
            {activeTab === 'pipeline' && renderPipelineTab()}
            {activeTab === 'roles' && renderRolesTab()}
            {activeTab === 'analytics' && renderAnalyticsTab()}
          </div>
        </div>

        {/* Activity sidebar */}
        <div className="activity-sidebar">
          <h4 className="sidebar-section-title"><Clock size={14} /> Recent Activity</h4>
          <div className="employer-activity-list">
            {EMPLOYER_RECENT_ACTIVITY.map(a => {
              const ac = activityIcons[a.type];
              return (
                <div key={a.id} className="emp-activity-item">
                  <div className="emp-activity-dot" style={{ background: ac?.bg, color: ac?.color }}><CheckCircle size={12} /></div>
                  <div className="emp-activity-content">
                    <p>{a.text}</p>
                    <span className="emp-activity-time">{a.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
