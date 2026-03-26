import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, Video, CheckCircle, Timer, AlertTriangle, X, ChevronRight } from 'lucide-react';
import { ASSESSMENT_QUESTIONS } from '../data/mockData';

interface Props { onComplete: () => void; }

// ─── Assessment ───────────────────────────────────────────────────────────────
function Assessment({ onDone }: { onDone: (score: number) => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(ASSESSMENT_QUESTIONS.length).fill(-1));
  const [selected, setSelected] = useState(-1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes
  const [tabWarning, setTabWarning] = useState(false);
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleVis = () => { if (document.hidden) setTabWarning(true); };
    document.addEventListener('visibilitychange', handleVis);
    return () => document.removeEventListener('visibilitychange', handleVis);
  }, []);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  const isWarning = timeLeft < 180;
  const q = ASSESSMENT_QUESTIONS[currentQ];

  const handleSelect = (idx: number) => {
    if (showAnswer) return;
    setSelected(idx);
    setShowAnswer(true);
    const newAns = [...answers];
    newAns[currentQ] = idx;
    setAnswers(newAns);
  };

  const handleNext = () => {
    if (currentQ < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(-1);
      setShowAnswer(false);
    } else {
      const score = answers.filter((a, i) => a === ASSESSMENT_QUESTIONS[i].correct).length;
      onDone(Math.round((score / ASSESSMENT_QUESTIONS.length) * 100));
    }
  };

  if (!agreed) {
    return (
      <div className="step-card">
        <div className="step-card-title"><ClipboardCheck size={22} /> Academic Integrity Agreement</div>
        <p className="step-card-desc">Before starting the technical assessment, please read and agree to the following terms:</p>
        <div style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 20, marginBottom: 24 }}>
          {[
            '• I will complete this assessment without external assistance',
            '• I will not switch browser tabs or windows during the test',
            '• Each question is displayed individually and cannot be revisited',
            '• A strict time limit applies — any remaining time will be forfeited on submit',
            '• My behavior will be monitored (tab switches, idle time, mouse activity)',
            '• Cheating may result in permanent disqualification from the platform',
          ].map((line, i) => (
            <p key={i} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 8, lineHeight: 1.5 }}>{line}</p>
          ))}
        </div>
        <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setAgreed(true)}>
          I Agree — Start Assessment <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="step-card">
      {tabWarning && (
        <div style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlertTriangle size={18} color="var(--accent-rose)" />
          <span style={{ fontSize: '0.875rem', color: 'var(--accent-rose)' }}>⚠️ Tab switch detected! This has been flagged. Please stay on this page.</span>
          <button onClick={() => setTabWarning(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-rose)', marginLeft: 'auto' }}><X size={16} /></button>
        </div>
      )}
      <div className="assessment-header">
        <span className="question-counter">Question {currentQ + 1} of {ASSESSMENT_QUESTIONS.length}</span>
        <div className={`timer ${isWarning ? 'warning' : ''}`}>
          <Timer size={16} /> {mins}:{secs}
        </div>
      </div>
      <div className="integrity-notice">
        <AlertTriangle size={16} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
        <p>Monitored session · Tab switching is flagged · One question at a time · No backtracking</p>
      </div>
      <div className="question-text">{q.question}</div>
      <div className="options-list">
        {q.options.map((opt, i) => {
          let cls = 'option-btn';
          if (showAnswer) {
            if (i === q.correct) cls += ' correct';
            else if (i === selected && i !== q.correct) cls += ' incorrect';
          } else if (i === selected) cls += ' selected';
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)}>
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          );
        })}
      </div>
      {showAnswer && (
        <div style={{ marginTop: 20 }}>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleNext}>
            {currentQ < ASSESSMENT_QUESTIONS.length - 1 ? 'Next Question →' : 'Finish Assessment'}
          </button>
        </div>
      )}
      <div className="assessment-progress">
        {ASSESSMENT_QUESTIONS.map((_, i) => (
          <div key={i} className={`assessment-dot ${i < currentQ ? 'answered' : i === currentQ ? 'current' : ''}`} />
        ))}
      </div>
    </div>
  );
}

// ─── AI Video Interview ────────────────────────────────────────────────────────
function AIInterview({ onDone }: { onDone: () => void }) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const INTERVIEW_QUESTIONS = [
    'Tell me about yourself and your professional background.',
    'Describe a challenging project you worked on and how you overcame obstacles.',
    'Where do you see yourself in 5 years, and how does this role align with your goals?',
  ];

  if (!started) {
    return (
      <div className="step-card">
        <div className="step-card-title"><Video size={22} /> AI Video Interview</div>
        <p className="step-card-desc">
          You'll have a 3-question video interview with our AI agent. The session takes approximately 5–8 minutes.
          Ensure you have a working webcam and microphone.
        </p>
        <div className="interview-info" style={{ marginBottom: 24 }}>
          {INTERVIEW_QUESTIONS.map((q, i) => (
            <div key={i} className="interview-q" style={{ padding: 14, background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
              <div className="interview-q-num" style={{ minWidth: 26, height: 26, borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{q}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setStarted(true)}>
          <Video size={18} /> Start AI Interview
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="step-card" style={{ textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--gradient-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 0 40px rgba(16,185,129,0.3)' }}>
          <CheckCircle size={40} color="white" />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>Interview Completed!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>Your AI interview has been recorded and scored. Your account is now fully verified.</p>
        <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={onDone}>
          Enter Dashboard <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="step-card">
      <div className="step-card-title"><Video size={22} /> Live AI Interview</div>
      <p className="step-card-desc">You are now connected with our AI interviewer. Answer all 3 questions clearly and confidently.</p>
      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-accent)', marginBottom: 20, background: 'var(--bg-secondary)' }}>
        <iframe
          src="https://studio.d-id.com/agents/share?id=v2_agt_bLeN7HOY&utm_source=copy&key=Y2tfVV8yXzFCVXhVc2dLVnZfV0dQOVky"
          width="100%"
          height="480"
          style={{ border: 'none', display: 'block' }}
          allow="camera; microphone"
          title="AI Interview Agent"
        />
      </div>
      <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setFinished(true)}>
        <CheckCircle size={18} /> I've Completed the Interview
      </button>
    </div>
  );
}

// ─── Phase 2 Main ──────────────────────────────────────────────────────────────
export default function Phase2Page({ onComplete }: Props) {
  const navigate = useNavigate();
  const [assessmentScore, setAssessmentScore] = useState<number | null>(null);
  const [subStep, setSubStep] = useState(0); // 0 = assessment, 1 = interview

  const handleAssessmentDone = (score: number) => {
    setAssessmentScore(score);
    setTimeout(() => setSubStep(1), 800);
  };

  const handleInterviewDone = () => {
    onComplete();
    navigate('/employee/dashboard');
  };

  const PHASE2_STEPS = [
    { label: 'Assessment', icon: ClipboardCheck },
    { label: 'Interview', icon: Video },
  ];

  return (
    <div className="verify-page">
      <div className="verify-container">
        <div className="verify-header">
          <h1 className="verify-title">Phase 2 — Skill Assessment & Interview</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Final steps to complete your profile verification</p>
        </div>

        <div className="stepper">
          {PHASE2_STEPS.map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-wrapper">
                <div className={`step-circle ${i === subStep ? 'active' : ''} ${(i === 0 && assessmentScore !== null) ? 'completed' : ''}`}>
                  {i === 0 && assessmentScore !== null ? <CheckCircle size={16} /> : <s.icon size={16} />}
                </div>
                <span className={`step-label ${i === subStep ? 'active' : ''} ${(i === 0 && assessmentScore !== null) ? 'completed' : ''}`}>{s.label}</span>
              </div>
              {i === 0 && <div className={`step-line ${assessmentScore !== null ? 'completed' : ''}`} />}
            </div>
          ))}
        </div>

        {assessmentScore !== null && subStep === 0 && (
          <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 'var(--radius-md)', padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle size={18} color="var(--accent-emerald)" />
            <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Assessment complete — Score: {assessmentScore}%</span>
          </div>
        )}

        {subStep === 0 && <Assessment onDone={handleAssessmentDone} />}
        {subStep === 1 && <AIInterview onDone={handleInterviewDone} />}
      </div>
    </div>
  );
}
