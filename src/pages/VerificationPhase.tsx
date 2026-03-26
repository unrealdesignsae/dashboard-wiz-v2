import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Award, Phone, CreditCard, CheckCircle, ChevronLeft, ChevronRight, Upload, Zap, Check } from 'lucide-react';
import { MOCK_CV_DATA, MOCK_LINKEDIN_DATA } from '../data/mockData';

interface Props { onComplete: () => void; }

const LinkedInIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;

const STEPS = [
  { id: 1, label: 'CV Upload', icon: FileText },
  { id: 2, label: 'LinkedIn', icon: LinkedInIcon },
  { id: 3, label: 'Certificates', icon: Award },
  { id: 4, label: 'Phone', icon: Phone },
  { id: 5, label: 'Gov ID', icon: CreditCard },
];

// ─── Step 1: CV Upload ───────────────────────────────────────────────────────
function StepCV({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [uploaded, setUploaded] = useState(done);
  const [extracting, setExtracting] = useState(false);
  const [extracted, setExtracted] = useState(done);
  const [cvData, setCvData] = useState(MOCK_CV_DATA);

  const handleUpload = () => {
    setUploaded(true);
    setExtracting(true);
    setTimeout(() => { setExtracting(false); setExtracted(true); onDone(); }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-card-title"><FileText size={22} /> CV Upload</div>
      <p className="step-card-desc">Upload your CV in PDF or Word format. Our AI will automatically extract your skills, experience, and qualifications.</p>

      {!uploaded ? (
        <div className="upload-zone" onClick={handleUpload}>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleUpload} />
          <div className="upload-icon"><Upload size={28} /></div>
          <div className="upload-text">Drag & drop your CV here</div>
          <div className="upload-hint">Supported: PDF, DOC, DOCX · Max 10MB</div>
          <div style={{ marginTop: 16 }}>
            <span className="btn btn-outline btn-sm">Browse Files</span>
          </div>
        </div>
      ) : (
        <div className="file-card">
          <div className="file-icon"><FileText size={18} /></div>
          <div className="file-info">
            <div className="file-name">Alex_Johnson_CV_2025.pdf</div>
            <div className="file-size">248 KB</div>
          </div>
          <CheckCircle size={18} color="var(--accent-emerald)" />
        </div>
      )}

      {extracting && (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 48, height: 48, border: '3px solid var(--border-accent)', borderTop: '3px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <p><Zap size={14} style={{ display: 'inline', marginRight: 4 }} />AI is extracting your data...</p>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}

      {extracted && (
        <div className="extracted-data">
          <div className="extracted-header"><Check size={16} /> AI Extracted — Click any field to edit</div>
          <div className="skill-tags">
            {cvData.skills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}
          </div>
          <div className="data-grid">
            {[
              { label: 'Current Role', key: 'currentRole' },
              { label: 'Years Experience', key: 'yearsExperience' },
              { label: 'Education', key: 'education' },
              { label: 'Location', key: 'location' },
            ].map(f => (
              <div key={f.key} className="data-item">
                <div className="data-label">{f.label}</div>
                <div className="data-value">
                  <input
                    value={(cvData as any)[f.key]}
                    onChange={e => setCvData({ ...cvData, [f.key]: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 2: LinkedIn ────────────────────────────────────────────────────────
function StepLinkedIn({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(done);

  const handleExtract = () => {
    if (!url) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setExtracted(true); onDone(); }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-card-title"><LinkedInIcon /> LinkedIn Profile</div>
      <p className="step-card-desc">Add your LinkedIn URL. We'll extract endorsements, activity score, and any additional skills not found in your CV.</p>

      <div className="linkedin-input-wrap">
        <div className="linkedin-icon-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </div>
        <input
          className="linkedin-input"
          placeholder="https://linkedin.com/in/your-profile"
          value={url}
          onChange={e => setUrl(e.target.value)}
        />
      </div>
      <button
        className="btn btn-primary"
        style={{ marginTop: 14, width: '100%' }}
        onClick={handleExtract}
        disabled={!url || loading}
      >
        {loading ? 'Extracting...' : 'Extract LinkedIn Data'}
      </button>

      {extracted && (
        <div className="linkedin-preview">
          <div className="linkedin-card">
            <div className="linkedin-profile-header">
              <div className="linkedin-avatar">AJ</div>
              <div>
                <div className="linkedin-name">{MOCK_LINKEDIN_DATA.name}</div>
                <div className="linkedin-headline">{MOCK_LINKEDIN_DATA.headline}</div>
              </div>
            </div>
            <div className="linkedin-stats">
              <div className="linkedin-stat">
                <div className="linkedin-stat-value">{MOCK_LINKEDIN_DATA.connections}</div>
                <div className="linkedin-stat-label">Connections</div>
              </div>
              <div className="linkedin-stat">
                <div className="linkedin-stat-value">{MOCK_LINKEDIN_DATA.endorsements}</div>
                <div className="linkedin-stat-label">Endorsements</div>
              </div>
              <div className="linkedin-stat">
                <div className="linkedin-stat-value">{MOCK_LINKEDIN_DATA.activityScore}</div>
                <div className="linkedin-stat-label">Activity Score</div>
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>Additional Skills Found</div>
              <div className="skill-tags">
                {MOCK_LINKEDIN_DATA.additionalSkills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}
              </div>
            </div>
            <div style={{ marginTop: 10, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              📌 Latest: {MOCK_LINKEDIN_DATA.recentActivity}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 3: Certificates ────────────────────────────────────────────────────
function StepCertificates({ onDone }: { onDone: () => void; done: boolean }) {
  const [certs, setCerts] = useState<string[]>([]);
  const [salaryUploaded, setSalaryUploaded] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const addCert = () => {
    setCerts(prev => [...prev, `Certificate_${prev.length + 1}.pdf`]);
    setVerifying(true);
    setTimeout(() => { setVerifying(false); setVerified(true); }, 1500);
  };

  const handleSalary = () => {
    setSalaryUploaded(true);
    if (verified || certs.length === 0) onDone();
    setTimeout(() => onDone(), 100);
  };

  const handleSkipCerts = () => {
    if (salaryUploaded) onDone();
  };

  return (
    <div className="step-card">
      <div className="step-card-title"><Award size={22} /> Certificates & Documents</div>
      <p className="step-card-desc">Upload professional certificates (optional). A salary certificate is required. All certificates will be verified via official URLs.</p>

      {/* Professional certs */}
      <div>
        <p className="form-label">Professional Certificates <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></p>
        <div className="upload-zone active" onClick={addCert} style={{ padding: '24px', cursor: 'pointer' }}>
          <input type="file" accept=".pdf,.jpg,.png" onChange={addCert} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
            <Upload size={20} color="var(--accent-primary)" />
            <span style={{ fontWeight: 600 }}>Upload Certificate</span>
          </div>
          <div className="upload-hint" style={{ marginTop: 6 }}>PDF, JPG, PNG accepted</div>
        </div>
        {certs.map((c, i) => (
          <div key={i} className="file-card">
            <div className="file-icon"><Award size={16} /></div>
            <div className="file-info">
              <div className="file-name">{c}</div>
              <div className="file-size">Uploaded</div>
            </div>
            {verifying && i === certs.length - 1 ? (
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>Verifying...</span>
            ) : (
              <CheckCircle size={16} color="var(--accent-emerald)" />
            )}
          </div>
        ))}
        {verified && (
          <div className="progress-verify" style={{ marginTop: 10 }}>
            <CheckCircle size={16} /> FireCrawl verified certificates successfully
          </div>
        )}
        {certs.length === 0 && (
          <button onClick={handleSkipCerts} className="btn btn-ghost btn-sm" style={{ marginTop: 10 }}>
            Skip — I have no professional certificates
          </button>
        )}
      </div>

      {/* Salary cert */}
      <div className="salary-cert-section">
        <div className="salary-cert-title">
          <Award size={18} color="var(--accent-amber)" />
          Salary Certificate <span style={{ color: 'var(--accent-rose)', fontWeight: 400 }}>*Required</span>
        </div>
        {!salaryUploaded ? (
          <div className="upload-zone" onClick={handleSalary} style={{ padding: '20px', cursor: 'pointer' }}>
            <input type="file" accept=".pdf" onChange={handleSalary} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
              <Upload size={20} color="var(--accent-amber)" />
              <span style={{ fontWeight: 600 }}>Upload Salary Certificate (PDF)</span>
            </div>
          </div>
        ) : (
          <>
            <div className="file-card">
              <div className="file-icon"><FileText size={16} /></div>
              <div className="file-info"><div className="file-name">Salary_Certificate_2025.pdf</div></div>
              <CheckCircle size={16} color="var(--accent-emerald)" />
            </div>
            <div className="salary-extracted">
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Extracted Monthly Salary</div>
                <div className="salary-amount">AED {MOCK_CV_DATA.currentSalary.toLocaleString()}</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Step 4: Phone ────────────────────────────────────────────────────────────
function StepPhone({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(done);

  const sendOtp = () => { if (phone) setOtpSent(true); };
  const verify = () => { if (otp.length >= 4) { setVerified(true); onDone(); } };

  return (
    <div className="step-card">
      <div className="step-card-title"><Phone size={22} /> Phone Verification</div>
      <p className="step-card-desc">Enter your phone number. We'll send a one-time SMS code to verify your number.</p>

      {verified ? (
        <div className="verified-badge"><CheckCircle size={18} /> Phone number verified successfully!</div>
      ) : (
        <div className="phone-step">
          <div>
            <label className="form-label">Phone Number</label>
            <div className="phone-input-row">
              <select className="country-code form-select">
                <option>🇦🇪 +971</option>
                <option>🇸🇦 +966</option>
                <option>🇬🇧 +44</option>
                <option>🇺🇸 +1</option>
              </select>
              <input
                className="form-input"
                type="tel"
                placeholder="50 123 4567"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>
          </div>
          <button className="btn btn-primary" onClick={sendOtp} disabled={!phone || otpSent}>
            {otpSent ? '✓ SMS Sent' : 'Send SMS Code'}
          </button>
          {otpSent && (
            <div>
              <label className="form-label">Enter the 4-digit code</label>
              <input
                className="form-input"
                placeholder="e.g. 1234"
                maxLength={4}
                value={otp}
                onChange={e => setOtp(e.target.value)}
                style={{ fontSize: '1.5rem', letterSpacing: '0.5em', textAlign: 'center' }}
              />
              <button className="btn btn-primary" style={{ width: '100%', marginTop: 12 }} onClick={verify} disabled={otp.length < 4}>
                Verify Phone
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
                💡 Preview tip: Enter any 4 digits
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Step 5: Government ID ───────────────────────────────────────────────────
function StepGovID({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [idNumber, setIdNumber] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(done);

  const handleVerify = () => {
    if (!selected || !idNumber) return;
    setVerifying(true);
    setTimeout(() => { setVerifying(false); setVerified(true); onDone(); }, 2200);
  };

  const types = [
    { id: 'emiratesId', icon: '🪪', label: 'Emirates ID' },
    { id: 'passport', icon: '📘', label: 'Passport' },
    { id: 'visa', icon: '🗂️', label: 'Residence Visa' },
    { id: 'nationalId', icon: '🆔', label: 'National ID' },
  ];

  return (
    <div className="step-card">
      <div className="step-card-title"><CreditCard size={22} /> Government ID Verification</div>
      <p className="step-card-desc">Select your ID type and enter the number. We'll verify it against official government databases to confirm your identity.</p>

      {verified ? (
        <div className="verified-badge"><CheckCircle size={18} /> Identity verified successfully via government database!</div>
      ) : (
        <>
          <div className="govid-options">
            {types.map(t => (
              <div
                key={t.id}
                className={`govid-option ${selected === t.id ? 'selected' : ''}`}
                onClick={() => setSelected(t.id)}
              >
                <div className="govid-option-icon">{t.icon}</div>
                <div className="govid-option-label">{t.label}</div>
              </div>
            ))}
          </div>
          {selected && (
            <div className="form-group">
              <label className="form-label">ID Number</label>
              <input
                className="form-input"
                placeholder="Enter your ID number"
                value={idNumber}
                onChange={e => setIdNumber(e.target.value)}
                style={{ letterSpacing: '0.1em' }}
              />
              <p className="form-hint">Your data is encrypted and only used for verification</p>
            </div>
          )}
          {verifying && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'rgba(99,102,241,0.06)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-accent)', marginBottom: 16 }}>
              <div style={{ width: 20, height: 20, border: '2px solid var(--border-accent)', borderTop: '2px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Verifying with government database...</span>
            </div>
          )}
          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleVerify}
            disabled={!selected || !idNumber || verifying}
          >
            {verifying ? 'Verifying...' : 'Verify Identity'}
          </button>
        </>
      )}
    </div>
  );
}

// ─── Main VerificationPhase ───────────────────────────────────────────────────
export default function VerificationPhase({ onComplete }: Props) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [stepDone, setStepDone] = useState([false, false, false, false, false]);

  const markDone = (i: number) => {
    setStepDone(prev => { const n = [...prev]; n[i] = true; return n; });
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else { onComplete(); navigate('/phase2'); }
  };

  const handlePrev = () => { if (step > 0) setStep(step - 1); };

  return (
    <div className="verify-page">
      <div className="verify-container">
        <div className="verify-header">
          <h1 className="verify-title">Phase 1 — Identity & Profile Verification</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Complete all steps to unlock your profile</p>
        </div>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={s.id} className="step-item">
              <div className="step-wrapper">
                <div className={`step-circle ${i === step ? 'active' : ''} ${stepDone[i] ? 'completed' : ''}`}>
                  {stepDone[i] ? <CheckCircle size={16} /> : <s.icon size={16} />}
                </div>
                <span className={`step-label ${i === step ? 'active' : ''} ${stepDone[i] ? 'completed' : ''}`}>{s.label}</span>
              </div>
              {i < 4 && <div className={`step-line ${stepDone[i] ? 'completed' : ''}`} />}
            </div>
          ))}
        </div>

        {/* Steps */}
        {step === 0 && <StepCV onDone={() => markDone(0)} done={stepDone[0]} />}
        {step === 1 && <StepLinkedIn onDone={() => markDone(1)} done={stepDone[1]} />}
        {step === 2 && <StepCertificates onDone={() => markDone(2)} done={stepDone[2]} />}
        {step === 3 && <StepPhone onDone={() => markDone(3)} done={stepDone[3]} />}
        {step === 4 && <StepGovID onDone={() => markDone(4)} done={stepDone[4]} />}

        <div className="step-nav">
          <button className="btn btn-secondary" onClick={handlePrev} disabled={step === 0}>
            <ChevronLeft size={16} /> Previous
          </button>
          <button className="btn btn-primary" onClick={handleNext} disabled={!stepDone[step]}>
            {step === 4 ? 'Complete Verification' : 'Next Step'} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
