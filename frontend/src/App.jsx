import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import VerifyOTP from './pages/Auth/VerifyOTP';
import FarmerDashboard from './pages/Farmer/FarmerDashboard';
import ManufacturerDashboard from './pages/Manufacturer/ManufacturerDashboard';
import AdminDashboard from './pages/Admin/AdminDashboard';
import './index.css';

import Home from './pages/Home/Home';

import ProtectedRoute from './components/Auth/ProtectedRoute';

function AppContent() {
    const location = useLocation();
    const hideNavbarRoutes = ['/login', '/signup', '/verify-otp'];
    const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);

    return (
        <div className="App">
            {shouldShowNavbar && <Navbar />}
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/verify-otp" element={<VerifyOTP />} />
                    <Route
                        path="/farmer"
                        element={
                            <ProtectedRoute>
                                <FarmerDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/manufacturer"
                        element={
                            <ProtectedRoute>
                                <ManufacturerDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
            <Toaster position="bottom-center" />
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
