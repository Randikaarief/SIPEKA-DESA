import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LaporanProvider } from "./context/LaporanContext";
import { ToastProvider } from "./context/ToastContext";

// Layout & Routing Guards
import AppShell from "./components/layout/AppShell";
import { ProtectedRoute } from "./router/ProtectedRoute";

// Pages
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// Citizen Pages
import DashboardPage from "./pages/warga/DashboardPage";
import BuatLaporanPage from "./pages/warga/BuatLaporanPage";
import DaftarLaporanPage from "./pages/warga/DaftarLaporanPage";
import DetailLaporanPage from "./pages/warga/DetailLaporanPage";
import ProfilPage from "./pages/warga/ProfilPage";

// Admin Pages
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import ManajemenLaporanPage from "./pages/admin/ManajemenLaporanPage";
import PetaSebaranPage from "./pages/admin/PetaSebaranPage";
import DetailLaporanAdminPage from "./pages/admin/DetailLaporanAdminPage";

const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "admin" ? (
    <Navigate to="/admin" replace />
  ) : (
    <Navigate to="/dashboard" replace />
  );
};

const App = () => {
  return (
    <AuthProvider>
      <LaporanProvider>
        <ToastProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Routes Wrapper */}
              <Route element={<AppShell />}>
                {/* Warga Specific Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute allowedRole="warga">
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/laporan/baru"
                  element={
                    <ProtectedRoute allowedRole="warga">
                      <BuatLaporanPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/laporan"
                  element={
                    <ProtectedRoute allowedRole="warga">
                      <DaftarLaporanPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/laporan/:id"
                  element={
                    <ProtectedRoute allowedRole="warga">
                      <DetailLaporanPage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Specific Routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRole="admin">
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/laporan"
                  element={
                    <ProtectedRoute allowedRole="admin">
                      <ManajemenLaporanPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/peta"
                  element={
                    <ProtectedRoute allowedRole="admin">
                      <PetaSebaranPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/laporan/:id"
                  element={
                    <ProtectedRoute allowedRole="admin">
                      <DetailLaporanAdminPage />
                    </ProtectedRoute>
                  }
                />

                {/* Shared Accessible Routes */}
                <Route
                  path="/profil"
                  element={
                    <ProtectedRoute>
                      <ProfilPage />
                    </ProtectedRoute>
                  }
                />
              </Route>

              {/* Root Redirect & Wildcard Fallback */}
              <Route path="/" element={<RootRedirect />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </ToastProvider>
      </LaporanProvider>
    </AuthProvider>
  );
};

export default App;
