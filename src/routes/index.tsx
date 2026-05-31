import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { FieldsPage } from '@/pages/FieldsPage';
import { FieldFormPage } from '@/pages/FieldFormPage';
import { AIAnalysisPage } from '@/pages/AIAnalysisPage';
import { IrrigationPage } from '@/pages/IrrigationPage';
import { useAuthStore } from '@/store/authStore';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { DevicesPage } from '@/pages/DevicesPage';
import { SettingsPage } from '@/pages/SettingsPage';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const GuestRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
    <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />
    <Route path="/forgot-password" element={<GuestRoute><ForgotPasswordPage /></GuestRoute>} />

    <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
      <Route index element={<DashboardPage />} />
      <Route path="fields" element={<FieldsPage />} />
      <Route path="fields/new" element={<FieldFormPage />} />
      <Route path="fields/:id/edit" element={<FieldFormPage />} />
      <Route path="fields/:id" element={<FieldsPage />} />
      <Route path="ai-analysis" element={<AIAnalysisPage />} />
      <Route path="irrigation" element={<IrrigationPage />} />
      <Route path="analytics" element={<AnalyticsPage />} />
      <Route path="devices" element={<DevicesPage />} />
      <Route path="settings" element={<SettingsPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
