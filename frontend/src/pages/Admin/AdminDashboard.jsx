import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Users, History, Check, X, BarChart2, TrendingUp, AlertTriangle } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/admin';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('analytics'); // Default to Analytics for "More Enhanced" feel
    const [manufacturers, setManufacturers] = useState([]);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        // Fetch both initially for analytics
        const fetchData = async () => {
            try {
                const [mRes, lRes] = await Promise.all([
                    axios.get(`${API_BASE}/manufacturers`),
                    axios.get(`${API_BASE}/logs`)
                ]);
                setManufacturers(mRes.data);
                setLogs(lRes.data);
            } catch (err) {
                toast.error('Failed to load dashboard data');
            }
        };
        fetchData();
    }, []);

    const handleApprove = async (id, approve) => {
        try {
            await axios.post(`${API_BASE}/approve-manufacturer`, { id, approve });
            toast.success(`Manufacturer ${approve ? 'approved' : 'rejected'}`);
            // Refresh
            const res = await axios.get(`${API_BASE}/manufacturers`);
            setManufacturers(res.data);
        } catch (err) {
            toast.error('Action failed');
        }
    };

    // --- ANALYTICS CALCULATIONS ---
    const totalLogs = logs.length;
    const fakesDetected = logs.filter(l => l.result === 'FAKE').length;
    const duplicatesDetected = logs.filter(l => l.result === 'DUPLICATE').length;
    const originals = logs.filter(l => l.result === 'ORIGINAL').length;
    const activeManufacturers = manufacturers.filter(m => m.is_approved).length;

    // Calculate Percentages
    const fakePercent = totalLogs ? Math.round((fakesDetected / totalLogs) * 100) : 0;
    const duplicatePercent = totalLogs ? Math.round((duplicatesDetected / totalLogs) * 100) : 0;
    const originalPercent = totalLogs ? Math.round((originals / totalLogs) * 100) : 0;

    // Manufacturer Activity (Simple aggregation)
    const manufacturerStats = manufacturers.map(m => {
        const mLogs = logs.filter(l => l.manufacturer_email === m.email);
        const mFakes = mLogs.filter(l => l.result === 'FAKE').length;
        return {
            ...m,
            total_verifications: mLogs.length,
            fakes_associated: mFakes
        };
    }).sort((a, b) => b.total_verifications - a.total_verifications);

    return (
        <div className="dashboard-page" style={{ paddingTop: '120px', background: '#f8fafc', minHeight: '90vh' }}>
            <div className="container">
                {/* Global Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#e0f2fe', color: '#0369a1' }}>
                            <TrendingUp size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Total Scans</h4>
                            <p>{totalLogs}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#fee2e2', color: '#991b1b' }}>
                            <AlertTriangle size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Threats Blocked</h4>
                            <p>{fakesDetected + duplicatesDetected}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dcfce7', color: '#15803d' }}>
                            <Users size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Active Brands</h4>
                            <p>{activeManufacturers}</p>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', background: 'white', padding: '10px', borderRadius: '16px', boxShadow: 'var(--shadow-soft)' }}>
                    <button
                        className={activeTab === 'analytics' ? 'primary' : ''}
                        style={{ flex: 1, background: activeTab !== 'analytics' && 'transparent', color: activeTab !== 'analytics' && 'var(--text-muted)' }}
                        onClick={() => setActiveTab('analytics')}
                    >
                        <BarChart2 size={18} style={{ marginRight: '8px' }} /> Analytics Hub
                    </button>
                    <button
                        className={activeTab === 'logs' ? 'primary' : ''}
                        style={{ flex: 1, background: activeTab !== 'logs' && 'transparent', color: activeTab !== 'logs' && 'var(--text-muted)' }}
                        onClick={() => setActiveTab('logs')}
                    >
                        <History size={18} style={{ marginRight: '8px' }} /> Verification Logs
                    </button>
                    <button
                        className={activeTab === 'manufacturers' ? 'primary' : ''}
                        style={{ flex: 1, background: activeTab !== 'manufacturers' && 'transparent', color: activeTab !== 'manufacturers' && 'var(--text-muted)' }}
                        onClick={() => setActiveTab('manufacturers')}
                    >
                        <Users size={18} style={{ marginRight: '8px' }} /> Manufacturer Management
                    </button>
                </div>

                {/* --- ANALYTICS TAB --- */}
                {activeTab === 'analytics' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>

                        {/* Threat Distribution Chart */}
                        <div className="card">
                            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <AlertTriangle size={20} color="#f59e0b" /> Verification Outcomes
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {/* Original Bar */}
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span style={{ fontWeight: '600', color: '#166534' }}>Authentic Seeds</span>
                                        <span style={{ fontWeight: 'bold' }}>{originalPercent}% ({originals})</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: '#f0fdf4', borderRadius: '6px', overflow: 'hidden' }}>
                                        <div style={{ width: `${originalPercent}%`, height: '100%', background: '#22c55e', borderRadius: '6px', transition: 'width 1s ease' }}></div>
                                    </div>
                                </div>

                                {/* Fake Bar */}
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span style={{ fontWeight: '600', color: '#991b1b' }}>Counterfeit / Fake</span>
                                        <span style={{ fontWeight: 'bold' }}>{fakePercent}% ({fakesDetected})</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: '#fef2f2', borderRadius: '6px', overflow: 'hidden' }}>
                                        <div style={{ width: `${fakePercent}%`, height: '100%', background: '#ef4444', borderRadius: '6px', transition: 'width 1s ease' }}></div>
                                    </div>
                                </div>

                                {/* Duplicate Bar */}
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span style={{ fontWeight: '600', color: '#854d0e' }}>Duplicates (Re-used)</span>
                                        <span style={{ fontWeight: 'bold' }}>{duplicatePercent}% ({duplicatesDetected})</span>
                                    </div>
                                    <div style={{ width: '100%', height: '12px', background: '#fffbeb', borderRadius: '6px', overflow: 'hidden' }}>
                                        <div style={{ width: `${duplicatePercent}%`, height: '100%', background: '#f59e0b', borderRadius: '6px', transition: 'width 1s ease' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Manufacturer Leaderboard */}
                        <div className="card">
                            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Users size={20} color="#0f172a" /> Top Manufacturers by Activity
                            </h3>
                            <div className="premium-table-container">
                                <table className="premium-table">
                                    <thead>
                                        <tr>
                                            <th>Manufacturer</th>
                                            <th>Total Scans</th>
                                            <th>Flagged Issues</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {manufacturerStats.slice(0, 5).map((m, i) => (
                                            <tr key={i}>
                                                <td style={{ fontWeight: '600' }}>{m.name}</td>
                                                <td>{m.total_verifications}</td>
                                                <td>
                                                    {m.fakes_associated > 0 ? (
                                                        <span className="badge error">{m.fakes_associated} Issues</span>
                                                    ) : (
                                                        <span className="badge success">Clean</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                        {manufacturerStats.length === 0 && (
                                            <tr><td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>No Activity Yet</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}


                {activeTab === 'manufacturers' ? (
                    <div className="premium-table-container">
                        <table className="premium-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {manufacturers.map((m, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: '500' }}>{m.name}</td>
                                        <td>{m.email}</td>
                                        <td>
                                            <span className={`badge ${m.is_approved ? 'success' : 'warning'}`}>
                                                {m.is_approved ? 'APPROVED' : 'PENDING'}
                                            </span>
                                        </td>
                                        <td>
                                            {!m.is_approved ? (
                                                <button
                                                    onClick={() => handleApprove(m._id, true)}
                                                    style={{ background: '#22c55e', color: 'white', padding: '8px 16px', fontSize: '0.8rem' }}
                                                >
                                                    Safe Approve
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleApprove(m._id, false)}
                                                    style={{ background: '#ef4444', color: 'white', padding: '8px 16px', fontSize: '0.8rem' }}
                                                >
                                                    Revoke
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="premium-table-container">
                        <table className="premium-table">
                            <thead>
                                <tr>
                                    <th>Timestamp</th>
                                    <th>UID</th>
                                    <th>Manufacturer</th>
                                    <th>Pattern</th>
                                    <th>Checksum</th>
                                    <th>Blockchain</th>
                                    <th>Integrity</th>
                                    <th>Decision</th>
                                    <th>Reason</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log, i) => {
                                    const metrics = log.metrics || {};
                                    return (
                                        <tr key={i}>
                                            <td style={{ fontSize: '0.85rem' }}>{new Date(log.timestamp).toLocaleString()}</td>
                                            <td style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{log.uid}</td>
                                            <td>
                                                <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>{log.manufacturer_name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.manufacturer_email}</div>
                                            </td>
                                            <td><span className={`badge ${metrics.pattern_valid ? 'success' : 'error'}`}>{metrics.pattern_valid ? 'OK' : 'FAIL'}</span></td>
                                            <td><span className={`badge ${metrics.checksum_valid ? 'success' : 'error'}`}>{metrics.checksum_valid ? 'OK' : 'FAIL'}</span></td>
                                            <td><span className={`badge ${metrics.blockchain_found ? 'success' : 'error'}`}>{metrics.blockchain_found ? 'YES' : 'NO'}</span></td>
                                            <td><span className={`badge ${metrics.hash_valid ? 'success' : 'error'}`}>{metrics.hash_valid ? 'MATCH' : 'BAD'}</span></td>

                                            <td>
                                                <span className={`badge ${log.result === 'ORIGINAL' ? 'success' : (log.result === 'DUPLICATE' ? 'warning' : 'error')}`}>
                                                    {log.result}
                                                </span>
                                            </td>
                                            <td style={{ fontSize: '0.8rem', maxWidth: '250px' }}>{log.reason}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
