import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthForm } from './components/auth/AuthForm';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { useAuthStore } from './store/auth';

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <BrowserRouter>
      {!isAuthenticated ? (
        <AuthForm />
      ) : (
        <Routes>
          <Route path="/*" element={<DashboardLayout />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;