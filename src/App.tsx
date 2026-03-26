import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import type { AppRole } from './types';
import AppHeader from './components/AppHeader';
import LoginPage from './pages/LoginPage';
import OtpPage from './pages/OtpPage';
import VerificationGateway from './pages/VerificationGateway';
import VerificationPhase from './pages/VerificationPhase';
import Phase2Page from './pages/Phase2Page';
import EmployeeDashboard from './pages/EmployeeDashboard';
import EmployerDashboard from './pages/EmployerDashboard';


function AppLayout() {
  const [role, setRole] = useState<AppRole>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [otpPending, setOtpPending] = useState(false);
  const [verificationDone, setVerificationDone] = useState(false);
  const [phase2Done, setPhase2Done] = useState(false);

  const handleLogin = (selectedRole: AppRole) => {
    setRole(selectedRole);
    setOtpPending(true);
  };

  const handleOtpVerified = () => {
    setOtpPending(false);
    setIsLoggedIn(true);
  };

  const handleVerificationComplete = () => setVerificationDone(true);
  const handlePhase2Complete = () => setPhase2Done(true);

  const showHeader = isLoggedIn;

  return (
    <>
      <div className="app-bg" />
      {showHeader && <AppHeader role={role} />}
      <Routes>
        <Route
          path="/"
          element={
            !isLoggedIn
              ? otpPending
                ? <Navigate to="/otp" replace />
                : <Navigate to="/login" replace />
              : role === 'employer'
                ? <Navigate to="/employer/dashboard" replace />
                : verificationDone
                  ? phase2Done
                    ? <Navigate to="/employee/dashboard" replace />
                    : <Navigate to="/phase2" replace />
                  : <Navigate to="/verification/gateway" replace />
          }
        />
        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to="/" replace />
              : <LoginPage onLogin={handleLogin} />
          }
        />
        <Route
          path="/otp"
          element={
            !otpPending
              ? <Navigate to="/" replace />
              : <OtpPage onVerified={handleOtpVerified} role={role} />
          }
        />
        <Route
          path="/verification/gateway"
          element={
            !isLoggedIn ? <Navigate to="/login" replace />
              : <VerificationGateway onStart={() => { }} />
          }
        />
        <Route
          path="/verification/phase1"
          element={
            !isLoggedIn ? <Navigate to="/login" replace />
              : <VerificationPhase onComplete={handleVerificationComplete} />
          }
        />
        <Route
          path="/phase2"
          element={
            !verificationDone ? <Navigate to="/verification/gateway" replace />
              : <Phase2Page onComplete={handlePhase2Complete} />
          }
        />
        <Route
          path="/employee/dashboard"
          element={
            !phase2Done ? <Navigate to="/" replace />
              : <EmployeeDashboard />
          }
        />
        <Route
          path="/employer/dashboard"
          element={
            role !== 'employer' ? <Navigate to="/" replace />
              : <EmployerDashboard />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
