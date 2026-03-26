import { useNavigate } from 'react-router-dom';
import { ShieldCheck, FileText, Award, Phone, CreditCard, ArrowRight } from 'lucide-react';

const LinkedInIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;

interface Props { onStart: () => void; }

const STEPS = [
  { icon: FileText, label: 'CV Upload', desc: 'AI extracts your skills & experience' },
  { icon: LinkedInIcon, label: 'LinkedIn URL', desc: 'Pulls endorsements & activity' },
  { icon: Award, label: 'Certificates', desc: 'Verified via official URLs' },
  { icon: Phone, label: 'Phone Verify', desc: 'SMS confirmation' },
  { icon: CreditCard, label: 'Government ID', desc: 'Official online verification' },
];

export default function VerificationGateway({ onStart }: Props) {
  const navigate = useNavigate();

  const handleStart = () => {
    onStart();
    navigate('/verification/phase1');
  };

  return (
    <div className="gateway-page">
      <div className="gateway-card">
        <div className="gateway-icon">
          <ShieldCheck size={52} color="white" />
        </div>
        <h1 className="gateway-title">Verification Required</h1>
        <p className="gateway-desc">
          To connect you with top employers, Dashboard Wiz requires a one-time verification of your profile.
          This ensures every candidate on our platform is authentic, qualified, and ready to work.
        </p>

        <div className="gateway-steps">
          {STEPS.map((step, i) => (
            <div key={i} className="gateway-step">
              <div className="gateway-step-num">{i + 1}</div>
              <div>
                <div className="gateway-step-text" style={{ fontWeight: 700, marginBottom: 2 }}>
                  {step.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-md)', padding: '16px 20px', marginBottom: 28, fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          ⏱️ This process typically takes <strong style={{ color: 'var(--text-primary)' }}>5–10 minutes</strong>.
          Once complete, your profile becomes visible to employers with a matching score of 80% or higher.
        </div>

        <button className="btn btn-primary btn-lg" onClick={handleStart} style={{ width: '100%' }}>
          Start Verification <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
