import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { PassengerLayout } from './layouts/PassengerLayout';
import { DriverLayout } from './layouts/DriverLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AuthLayout } from './layouts/AuthLayout';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { SafetyPage } from './pages/public/SafetyPage';

// Passenger Pages
import { BookRidePage } from './pages/passenger/BookRidePage';
import { CarpoolSearchPage } from './pages/passenger/CarpoolSearchPage';
import { RideHistoryPage } from './pages/passenger/RideHistoryPage';

// Driver Pages
import { DriverDashboard } from './pages/driver/DriverDashboard';
import { OfferRidePage } from './pages/driver/OfferRidePage';
import { EarningsPage } from './pages/driver/EarningsPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/safety" element={<SafetyPage />} />
        </Route>

        {/* Passenger Dashboard Routes */}
        <Route path="/passenger" element={<PassengerLayout />}>
          <Route index element={<Navigate to="/passenger/book" replace />} />
          <Route path="book" element={<BookRidePage />} />
          <Route path="carpool" element={<CarpoolSearchPage />} />
          <Route path="rides" element={<RideHistoryPage />} />
        </Route>

        {/* Driver Dashboard Routes */}
        <Route path="/driver" element={<DriverLayout />}>
          <Route index element={<DriverDashboard />} />
          <Route path="offer-ride" element={<OfferRidePage />} />
          <Route path="earnings" element={<EarningsPage />} />
        </Route>

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dispatch" element={<AdminDashboard />} />
          <Route path="users" element={<AdminDashboard />} />
        </Route>

        {/* Authentication Routes */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="/auth/login" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
