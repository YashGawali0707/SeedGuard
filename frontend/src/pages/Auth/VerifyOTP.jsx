import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_BASE = 'http://localhost:5000/api/auth';

const VerifyOTP = () => {
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return toast.error('Email not found');

        setLoading(true);
        try {
            await axios.post(`${API_BASE}/verify-otp`, { email, otp });
            toast.success('Account verified! Please login');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <img
                    src="/images/otp_bg.png"
                    alt="Agriculture field"
                    className="auth-bg-img"
                />
                <div className="auth-brand">
                    <span>🌱 SeedGuard</span>
                </div>
                <div className="auth-left-content">
                    <h1>Just One Step Away.</h1>
                    <p>Verify your email to complete your registration and secure your account.</p>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-card">
                    <div className="auth-header">
                        <h2>Verify Your Email</h2>
                        <p>We've sent a 6-digit code to <strong>{email}</strong></p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label style={{ textAlign: 'center', marginBottom: '15px' }}>Enter 6-Digit Code</label>
                            <input
                                type="text"
                                placeholder="000000"
                                maxLength="6"
                                required
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="otp-input"
                            />
                        </div>

                        <button type="submit" className="primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} disabled={loading}>
                            {loading ? 'Verifying...' : 'Verify & Continue'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
