import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_BASE = 'http://localhost:5000/api/auth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post(`${API_BASE}/login`, { email, password });
            const { token, role, name } = res.data;

            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', name);

            toast.success(`Welcome back, ${name}!`);

            if (role === 'admin') navigate('/admin');
            else if (role === 'manufacturer') navigate('/manufacturer');
            else navigate('/farmer');

        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-left">
                <img
                    src="/images/login_bg.png"
                    alt="Farm background"
                    className="auth-bg-img"
                />
                <div className="auth-brand">
                    <span>🌱 SeedGuard</span>
                </div>
                <div className="auth-left-content">
                    <h1>Welcome Back, Farmer.</h1>
                    <p>Log in to access your dashboard and verify your seeds with blockchain security.</p>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-card">
                    <div className="auth-header">
                        <h2>Login</h2>
                        <p>Enter your credentials to access your account.</p>
                    </div>

                    <form onSubmit={handleLogin} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} disabled={loading}>
                            {loading ? 'Logging in...' : 'Sign In'}
                        </button>
                    </form>

                    <p style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                        New to SeedGuard? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
