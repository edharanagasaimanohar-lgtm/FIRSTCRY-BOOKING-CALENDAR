import React, { useContext } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import BookedSlots from '../pages/BookedSlots';
import Centres from '../pages/Centres';
import CentreDetails from '../pages/CentreDetails';
import Booking from '../pages/Booking';
import Confirmation from '../pages/Confirmation';
import Account from '../pages/Account';
import Login from '../pages/Login';

// Protective Route Guard Component
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AppContext);
  const location = useLocation();

  if (!isAuthenticated) {
    // Forward guests to signup page while preserving target path
    return <Navigate to={`/signup?redirect=${location.pathname}`} replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/centres" element={<Centres />} />
      <Route path="/centres/:id" element={<CentreDetails />} />
      <Route
        path="/booking"
        element={
          <ProtectedRoute>
            <Booking />
          </ProtectedRoute>
        }
      />
      <Route
        path="/confirmation/:bookingId"
        element={
          <ProtectedRoute>
            <Confirmation />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Login />} />
      <Route
        path="/account"
        element={
          <ProtectedRoute>
            <Account />
          </ProtectedRoute>
        }
      />
      <Route
        path="/booked-slots"
        element={
          <ProtectedRoute>
            <BookedSlots />
          </ProtectedRoute>
        }
      />
      {/* Guarded dashboard alias for authenticated users */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Route Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
