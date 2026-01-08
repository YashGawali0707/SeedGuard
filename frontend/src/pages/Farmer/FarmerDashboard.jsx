import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { ShieldCheck, ShieldAlert, ShieldQuestion } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/farmer';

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
                            <div style={{
                                marginTop: '30px',
                                padding: '30px',
                                borderRadius: '24px',
                                background: getStatusInfo(result.result).bg,
                                border: `2px solid ${getStatusInfo(result.result).color}`,
                                animation: 'fadeIn 0.5s ease'
                            }}>
                                <div style={{ color: getStatusInfo(result.result).color, display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                                    {getStatusInfo(result.result).icon}
                                </div>
                                <h2 style={{ color: getStatusInfo(result.result).color, marginBottom: '8px', fontSize: '1.8rem' }}>{getStatusInfo(result.result).title}</h2>
                                <p style={{ color: '#334155', fontWeight: '500' }}>{getStatusInfo(result.result).desc}</p>

                                {result.result === 'ORIGINAL' && (
                                    <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255,255,255,0.6)', borderRadius: '12px', textAlign: 'left' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                            <div>
                                                <small style={{ color: '#64748b' }}>Variety</small>
                                                <div style={{ fontWeight: '700', color: '#0f172a' }}>{result.seed_details?.seed_name}</div>
                                            </div>
                                            <div>
                                                <small style={{ color: '#64748b' }}>Batch</small>
                                                <div style={{ fontWeight: '700', color: '#0f172a' }}>{result.seed_details?.batch_number}</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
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
