import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import RoleProtectedRoute from './components/RoleProtectedRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DonationsPage from './pages/DonationsPage';
import DonationDetailsPage from './pages/DonationDetailsPage';
import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import FAQPage from './pages/FAQPage';

import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import PickupTrackingPage from './pages/PickupTrackingPage';
import RequestsPage from './pages/RequestsPage';

import DonorDashboard from './pages/DonorDashboard';
import CreateDonationPage from './pages/CreateDonationPage';
import EditDonationPage from './pages/EditDonationPage';

import ReceiverDashboard from './pages/ReceiverDashboard';

import VolunteerDashboard from './pages/VolunteerDashboard';

import AdminDashboard from './pages/AdminDashboard';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminDonationsPage from './pages/AdminDonationsPage';
import AdminCategoriesPage from './pages/AdminCategoriesPage';
import AdminReportsPage from './pages/AdminReportsPage';
import AdminActivityLogsPage from './pages/AdminActivityLogsPage';
import AdminSettingsPage from './pages/AdminSettingsPage';

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <NotificationProvider>
            <div className="app-container">
              <Navbar />

              <div className="main-content">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/donations" element={<DonationsPage />} />
                  <Route path="/donations/:id" element={<DonationDetailsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/faq" element={<FAQPage />} />

                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/notifications"
                    element={
                      <ProtectedRoute>
                        <NotificationsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/pickup-tracking/:id"
                    element={
                      <ProtectedRoute>
                        <PickupTrackingPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/requests"
                    element={
                      <ProtectedRoute>
                        <RequestsPage />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/donor-dashboard"
                    element={
                      <RoleProtectedRoute allowedRoles={['donor']}>
                        <DonorDashboard />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/donations/create"
                    element={
                      <RoleProtectedRoute allowedRoles={['donor']}>
                        <CreateDonationPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/donations/my"
                    element={
                      <RoleProtectedRoute allowedRoles={['donor']}>
                        <DonorDashboard />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/donations/edit/:id"
                    element={
                      <RoleProtectedRoute allowedRoles={['donor', 'admin']}>
                        <EditDonationPage />
                      </RoleProtectedRoute>
                    }
                  />

                  <Route
                    path="/receiver-dashboard"
                    element={
                      <RoleProtectedRoute allowedRoles={['receiver']}>
                        <ReceiverDashboard />
                      </RoleProtectedRoute>
                    }
                  />

                  <Route
                    path="/volunteer-dashboard"
                    element={
                      <RoleProtectedRoute allowedRoles={['volunteer']}>
                        <VolunteerDashboard />
                      </RoleProtectedRoute>
                    }
                  />

                  <Route
                    path="/admin"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/users"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminUsersPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/donations"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminDonationsPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/requests"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <RequestsPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/categories"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminCategoriesPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/reports"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminReportsPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/activity-logs"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminActivityLogsPage />
                      </RoleProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/settings"
                    element={
                      <RoleProtectedRoute allowedRoles={['admin']}>
                        <AdminSettingsPage />
                      </RoleProtectedRoute>
                    }
                  />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </div>

              <Footer />
            </div>
          </NotificationProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
