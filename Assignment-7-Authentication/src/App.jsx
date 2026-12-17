import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { ToastProvider } from './components/Toast.jsx';

function ProtectedRoute({ children }) {
  const { user, isChecking } = useAuth();
  if (isChecking) return <div className="screen-loader"><span className="spinner" /> Restoring session…</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function LoginRoute() {
  const { user, isChecking } = useAuth();
  if (isChecking) return <div className="screen-loader"><span className="spinner" /> Loading…</div>;
  return user ? <Navigate to="/dashboard" replace /> : <LoginPage />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<DashboardPage section="overview" />} />
        <Route path="profile" element={<DashboardPage section="profile" />} />
        <Route path="security" element={<DashboardPage section="security" />} />
        <Route path="settings" element={<DashboardPage section="settings" />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ToastProvider>
  );
}
