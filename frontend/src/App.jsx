import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { jwtDecode } from 'jwt-decode';

import { setUserFromToken } from './slices/authSlice';

// Layouts
import PublicLayout from './layouts/PublicLayout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import CreateTransportRequest from './pages/CreateTransportRequest';
import JoinPoolPage from './pages/JoinPoolPage';
import ProfilePage from './pages/ProfilePage';
import DriverDashboard from './pages/DriverDashboard';
import CreateVehicle from './pages/CreateVehicle';

// Protected Route Component
function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Decode token and set user on app load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Token is valid, user will be fetched from protected routes
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />

        {/* Farmer Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="Farmer">
              <FarmerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transport/create"
          element={
            <ProtectedRoute requiredRole="Farmer">
              <CreateTransportRequest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transport/available"
          element={
            <ProtectedRoute requiredRole="Farmer">
              <JoinPoolPage />
            </ProtectedRoute>
          }
        />

        {/* Driver Routes */}
        <Route
          path="/driver/dashboard"
          element={
            <ProtectedRoute requiredRole="Driver">
              <DriverDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver/vehicles"
          element={
            <ProtectedRoute requiredRole="Driver">
              <DriverDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver/vehicles/create"
          element={
            <ProtectedRoute requiredRole="Driver">
              <CreateVehicle />
            </ProtectedRoute>
          }
        />

        {/* Common Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

function HomePage() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    return (
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-green-700 mb-4">
          Welcome to AgriPool, {user?.name}!
        </h1>
        <p className="text-gray-700 text-lg mb-8">
          Efficiently manage agricultural transport pooling
        </p>
        <div className="flex justify-center gap-4">
          {user?.role === 'Farmer' && (
            <>
              <a
                href="/dashboard"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
              >
                Go to Dashboard
              </a>
              <a
                href="/transport/create"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Create Request
              </a>
            </>
          )}
          {user?.role === 'Driver' && (
            <>
              <a
                href="/driver/dashboard"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                View Dashboard
              </a>
              <a
                href="/driver/vehicles/create"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
              >
                Register Vehicle
              </a>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-green-700 mb-4">
          🌾 AgriPool
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Smart transportation pooling platform for farmers to collectively move
          agricultural produce to markets efficiently and cost-effectively.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/register"
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700"
          >
            Get Started
          </a>
          <a
            href="/login"
            className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50"
          >
            Sign In
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          icon="📍"
          title="Smart Pooling"
          description="Join existing transport requests to share costs and resources"
        />
        <FeatureCard
          icon="🚛"
          title="Fleet Management"
          description="Drivers can manage vehicle inventory and availability"
        />
        <FeatureCard
          icon="💰"
          title="Cost Efficient"
          description="Reduce transportation costs by sharing vehicle capacity"
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
