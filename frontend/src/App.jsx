import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Fleet from './pages/Fleet';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

// Customer Dashboard
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BookVehicle from './pages/customer/BookVehicle';
import TrackBookings from './pages/customer/TrackBookings';
import CustomerProfile from './pages/customer/CustomerProfile';

// Admin Dashboard
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageVehicles from './pages/admin/ManageVehicles';
import ManageDrivers from './pages/admin/ManageDrivers';
import ManageBookings from './pages/admin/ManageBookings';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Customer Dashboard Routes */}
              <Route path="/dashboard" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
              <Route path="/dashboard/book" element={<ProtectedRoute><BookVehicle /></ProtectedRoute>} />
              <Route path="/dashboard/bookings" element={<ProtectedRoute><TrackBookings /></ProtectedRoute>} />
              <Route path="/dashboard/profile" element={<ProtectedRoute><CustomerProfile /></ProtectedRoute>} />

              {/* Admin Dashboard Routes */}
              <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/vehicles" element={<ProtectedRoute adminOnly><ManageVehicles /></ProtectedRoute>} />
              <Route path="/admin/drivers" element={<ProtectedRoute adminOnly><ManageDrivers /></ProtectedRoute>} />
              <Route path="/admin/bookings" element={<ProtectedRoute adminOnly><ManageBookings /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
