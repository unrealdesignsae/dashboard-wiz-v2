import { useState, useRef, useEffect } from 'react';
import { Mail, RefreshCw } from 'lucide-react';
import type { AppRole } from '../types';

interface Props { onVerified: () => void; role: AppRole; }

export default function OtpPage({ onVerified, role }: Props) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resent, setResent] = useState(false);
  const [error, setError] = useState('');
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { inputsRef.current[0]?.focus(); }, []);

  const handleChange = (index: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[index] = val;
    setOtp(next);
    setError('');
    if (val && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < 6) { setError('Please enter the 6-digit code.'); return; }
    // Mock: any 6-digit code works
    onVerified();
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setResent(true);
    setTimeout(() => setResent(false), 3000);
    inputsRef.current[0]?.focus();
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <div className="otp-icon">
          <Mail size={32} />
        </div>
        <h1 className="otp-title">Check your inbox</h1>
        <p className="otp-subtitle">
          We sent a 6-digit verification code to your email address. Enter it below to continue as a{' '}
          <strong style={{ color: 'var(--accent-tertiary)' }}>
            {role === 'employer' ? 'Employer' : 'Job Seeker'}
          </strong>.
        </p>

        <div className="otp-inputs">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { inputsRef.current[i] = el; }}
              className="otp-input"
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
            />
          ))}
        </div>

        {error && (
          <p style={{ color: 'var(--accent-rose)', fontSize: '0.875rem', marginBottom: 16, textAlign: 'center' }}>
            {error}
          </p>
        )}

        <button
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginBottom: 20 }}
          onClick={handleVerify}
          disabled={otp.join('').length < 6}
        >
          Verify & Continue
        </button>

        <div className="otp-resend">
          {resent ? (
            <span style={{ color: 'var(--accent-emerald)' }}>✓ Code resent successfully!</span>
          ) : (
            <>
              Didn't receive it?{' '}
              <button onClick={handleResend} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <RefreshCw size={12} /> Resend code
              </button>
            </>
          )}
        </div>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          💡 Tip: Enter any 6 digits to proceed in this preview
        </p>
      </div>
    </div>
  );
}
