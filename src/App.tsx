import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/landing/LandingPage';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ForgotPassword from './components/auth/ForgotPassword';
import MainLayout from './components/layout/MainLayout';
import MainDashboard from './components/dashboard/MainDashboard';
import MineLocationMap from './components/mine-map/MineLocationMap';
import ReportsManagement from './components/reports/ReportsManagement';
import LiveMonitoring from './components/monitoring/LiveMonitoring';
import WorkerTracking from './components/workers/WorkerTracking';
import InspectorFeedback from './components/feedback/InspectorFeedback';
import UserManagement from './components/admin/UserManagement';
import Settings from './components/settings/Settings';

export type UserRole = 'site_manager' | 'managing_director' | 'rmb_inspector' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  assignedMineId?: string;
  company?: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // Check for dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', JSON.stringify(newMode));
  };

  return (
    <Router>
      <div className={darkMode ? 'dark' : ''}>
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LandingPage />
              )
            }
          />
          
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/register"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <RegisterPage />
              )
            }
          />
          <Route
            path="/forgot-password"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <ForgotPassword />
              )
            }
          />
          
          {currentUser ? (
            <Route
              path="/*"
              element={
                <MainLayout
                  user={currentUser}
                  onLogout={handleLogout}
                  darkMode={darkMode}
                  toggleDarkMode={toggleDarkMode}
                >
                  <Routes>
                    <Route path="/dashboard" element={<MainDashboard user={currentUser} />} />
                    <Route path="/mines" element={<MineLocationMap user={currentUser} />} />
                    <Route path="/reports" element={<ReportsManagement user={currentUser} />} />
                    <Route path="/monitoring/:mineId?" element={<LiveMonitoring user={currentUser} />} />
                    <Route path="/workers/:mineId?" element={<WorkerTracking user={currentUser} />} />
                    {currentUser.role === 'rmb_inspector' && (
                      <Route path="/feedback" element={<InspectorFeedback user={currentUser} />} />
                    )}
                    {(currentUser.role === 'admin' || currentUser.role === 'rmb_inspector') && (
                      <Route path="/users" element={<UserManagement user={currentUser} />} />
                    )}
                    <Route path="/settings" element={<Settings user={currentUser} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </MainLayout>
              }
            />
          ) : (
            <Route path="*" element={<Navigate to="/login" replace />} />
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;