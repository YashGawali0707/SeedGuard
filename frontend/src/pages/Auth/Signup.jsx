import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_BASE = 'http://localhost:5000/api/auth';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'farmer'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(`${API_BASE}/signup`, formData);
            toast.success('OTP sent to your email');
            navigate('/verify-otp', { state: { email: formData.email } });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <img
                    src="/images/signup_bg.png"
                    alt="Agriculture field"
                    className="auth-bg-img"
                />
                <div className="auth-brand">
                    <span>🌱 SeedGuard</span>
                </div>
                <div className="auth-left-content">
                    <h1>Join the Revolution.</h1>
                    <p>Create an account to start protecting your harvest and securing the future of agriculture.</p>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-card">
                    <div className="auth-header">
                        <h2>Create Account</h2>
                        <p>Join thousands of farmers and manufacturers.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                required
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Create a strong password"
                                required
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>I am a:</label>
                            <select
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                value={formData.role}
                            >
                                <option value="farmer">Farmer</option>
                                <option value="manufacturer">Seed Manufacturer</option>
                                <option value="admin">System Admin</option>
                            </select>
                        </div>

                        <button type="submit" className="primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} disabled={loading}>
                            {loading ? 'Sending OTP...' : 'Get Started'}
                        </button>
                    </form>

                    <p style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Log In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
