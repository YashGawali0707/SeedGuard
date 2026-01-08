import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { ShieldCheck, ShieldAlert, ShieldQuestion } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/farmer';

const ReportRow = ({ label, value, isBold, isStatus }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#64748b', fontSize: '0.95rem' }}>{label}</span>
        <span style={{
            fontWeight: isBold ? '700' : '500',
            color: isStatus ? (value === 'ORIGINAL' ? '#16a34a' : 'red') : '#334155',
            fontSize: isBold ? '1rem' : '0.95rem'
        }}>
            {value}
        </span>
    </div>
);

const FarmerDashboard = () => {
    const [uid, setUid] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);

    const handleVerify = async (e) => {
        e.preventDefault();
        if (!uid) return toast.error('Please enter a UID');

        setLoading(true);
        setResult(null);
        try {
            const res = await axios.post(`${API_BASE}/verify-uid`, { uid });
            const verificationResult = res.data;
            setResult(verificationResult);

            // Add to history
            const newHistoryItem = {
                uid: uid,
                result: verificationResult.result,
                timestamp: new Date().toLocaleString()
            };
            setHistory([newHistoryItem, ...history]);

            if (verificationResult.result === 'ORIGINAL') toast.success('Original Seed Detected!');
            else if (verificationResult.result === 'DUPLICATE') toast.error('Warning: Duplicate Seed!');
            else toast.error('Fake Seed Detected!');

        } catch (err) {
            if (err.response?.status === 404) {
                const fakeResult = { result: 'FAKE' };
                setResult(fakeResult);
                setHistory([{ uid, result: 'FAKE', timestamp: new Date().toLocaleString() }, ...history]);
                toast.error('Fake Seed Detected!');
            } else {
                toast.error('Verification failed');
            }
        } finally {
            setLoading(false);
        }
    };

    const getStatusInfo = (status) => {
        switch (status) {
            case 'ORIGINAL':
                return { icon: <ShieldCheck size={64} />, color: '#16a34a', bg: '#dcfce7', title: 'Authentic Seed', desc: 'Secure blockchain verification passed.' };
            case 'DUPLICATE':
                return { icon: <ShieldAlert size={64} />, color: '#ca8a04', bg: '#fef9c3', title: 'Duplicate Warning', desc: 'UID exists but has been used before.' };
            default:
                return { icon: <ShieldQuestion size={64} />, color: '#dc2626', bg: '#fee2e2', title: 'Fake / Invalid', desc: 'Not found in official records.' };
        }
    };

    return (
        <div className="dashboard-page" style={{ paddingTop: '120px', background: '#f8fafc', minHeight: '100vh' }}>
            <div className="container">
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="glass-card text-center">
                        <h1 style={{ color: 'var(--secondary)', marginBottom: '10px', fontSize: '2rem' }}>Verify Seed Quality</h1>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
                            Protect your harvest. Verify the authenticity of your seeds instantly.
                        </p>

                        <form onSubmit={handleVerify}>
                            <div style={{ position: 'relative', marginBottom: '20px' }}>
                                <input
                                    type="text"
                                    placeholder="SG-XXXX-XXXX-XXXX-C"
                                    value={uid}
                                    onChange={(e) => setUid(e.target.value.toUpperCase())}
                                    style={{
                                        textAlign: 'center',
                                        letterSpacing: '2px',
                                        fontWeight: '700',
                                        fontSize: '1.25rem',
                                        padding: '16px',
                                        border: '2px dashed #94a3b8'
                                    }}
                                />
                            </div>
                            <button type="submit" className="primary" style={{ width: '100%', fontSize: '1.1rem', padding: '16px' }} disabled={loading}>
                                {loading ? 'Scanning Blockchain...' : 'VERIFY NOW'}
                            </button>
                        </form>

                        {result && (
                            <>
                                {/* Main Visual Result Card */}
                                <div style={{
                                    marginTop: '30px',
                                    padding: '30px',
                                    borderRadius: '24px',
                                    background: getStatusInfo(result.result).bg,
                                    border: `2px solid ${getStatusInfo(result.result).color}`,
                                    animation: 'fadeIn 0.5s ease',
                                    marginBottom: '30px'
                                }}>
                                    <div style={{ color: getStatusInfo(result.result).color, display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                                        {getStatusInfo(result.result).icon}
                                    </div>
                                    <h2 style={{ color: getStatusInfo(result.result).color, marginBottom: '8px', fontSize: '1.8rem' }}>{getStatusInfo(result.result).title}</h2>
                                    <p style={{ color: '#334155', fontWeight: '500' }}>{getStatusInfo(result.result).desc}</p>
                                </div>

                                {/* Official Verification Report (Auto-Generated) */}
                                {result.report && (
                                    <div className="glass-card" style={{ textAlign: 'left', border: '1px solid #e2e8f0', background: 'white' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px' }}>
                                            <div>
                                                <h3 style={{ margin: 0, color: 'var(--primary-dark)', fontSize: '1.2rem' }}>📄 Seed Verification Report</h3>
                                                <small style={{ color: '#64748b' }}>Generated on {new Date(result.report.verification_date).toLocaleDateString()}</small>
                                            </div>
                                            <div style={{
                                                background: new Date() > new Date(result.report.expiry_date) ? '#fee2e2' : '#dcfce7',
                                                color: new Date() > new Date(result.report.expiry_date) ? '#dc2626' : '#15803d',
                                                fontWeight: '700',
                                                padding: '6px 14px',
                                                borderRadius: '20px',
                                                fontSize: '0.85rem',
                                                textTransform: 'uppercase'
                                            }}>
                                                {new Date() > new Date(result.report.expiry_date) ? 'EXPIRED' : 'ACTIVE REPORT'}
                                            </div>
                                        </div>

                                        {/* Report Details Grid */}
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                                            <ReportRow label="UID Reference" value={result.report.uid} />
                                            <ReportRow label="Seed Variety" value={result.report.seed_name} isBold />
                                            <ReportRow label="Batch Number" value={result.report.batch_number} />
                                            <ReportRow label="Manufacturer" value={result.report.manufacturer_email} />
                                            <ReportRow label="Mfg. Date" value={result.report.manufacturing_date !== 'N/A' ? new Date(result.report.manufacturing_date).toLocaleDateString() : 'N/A'} />
                                            <div style={{ borderTop: '1px dashed #cbd5e1', margin: '10px 0' }}></div>
                                            <ReportRow label="Verification Status" value={result.report.verification_result} isStatus />
                                            <ReportRow label="Report Expires On" value={new Date(result.report.expiry_date).toLocaleDateString()} />
                                        </div>

                                        <div style={{ marginTop: '20px', fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center', fontStyle: 'italic' }}>
                                            This report is automatically generated by SeedGuard Blockchain and is valid for 1 year.
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Recent History */}
                    {history.length > 0 && (
                        <div style={{ marginTop: '40px' }}>
                            <h3 style={{ color: 'var(--text-muted)', marginBottom: '15px', paddingLeft: '10px' }}>Recent Scans</h3>
                            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                                {history.map((item, idx) => (
                                    <div key={idx} style={{
                                        padding: '16px 20px',
                                        borderBottom: '1px solid #f1f5f9',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <div>
                                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{item.uid}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{item.timestamp}</div>
                                        </div>
                                        <div className={`badge ${item.result === 'ORIGINAL' ? 'success' : (item.result === 'DUPLICATE' ? 'warning' : 'error')}`}>
                                            {item.result}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FarmerDashboard;
