import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './views/Home';
import SignUp from './views/SignUp';
import SignIn from './views/SignIn';
import PublicLayout from './layouts/PublicLayout';
import AccountLayout from './layouts/AccountLayout';
import AccountDashboard from './views/account/AccountDashboard';
import AccountProfile from './views/account/AccountProfile';
import AccountPosts from './views/account/AccountPosts';
import AccountSettings from './views/account/AccountSettings';
import { AuthProvider, useAuth } from './auth/AuthContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return isAuthenticated ? <>{children}</> : <Navigate to="/sign-in" />;
}

const App: React.FC = () => (
  <AuthProvider>
    <Routes>
      {/* Public routes with shared layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Route>

      {/* Protected account routes */}
      <Route path="/account/*" element={
        <ProtectedRoute>
          <AccountLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AccountDashboard />} />
        <Route path="profile" element={<AccountProfile />} />
        <Route path="posts" element={<AccountPosts />} />
        <Route path="settings" element={<AccountSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </AuthProvider>
);

export default App;