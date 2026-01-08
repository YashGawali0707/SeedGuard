import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { PackagePlus, List, ExternalLink } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/manufacturer';

const ManufacturerDashboard = () => {
    const [activeTab, setActiveTab] = useState('list');
    const [form, setForm] = useState({ seed_name: '', batch_number: '', quantity: 1 });
    const [mySeeds, setMySeeds] = useState([]);
    const [loading, setLoading] = useState(false);
    const email = localStorage.getItem('userEmail');

    useEffect(() => {
        fetchMySeeds();
    }, []);

    const fetchMySeeds = async () => {
        try {
            const res = await axios.get(`${API_BASE}/my-seeds?email=${email}`);
            setMySeeds(res.data);
        } catch (err) {
            toast.error('Failed to fetch seeds');
        }
    };

    // Calculate Stats
    const totalSeeds = mySeeds.length;
    const totalBatches = new Set(mySeeds.map(s => s.batch_number)).size;
    const verifiedSeeds = mySeeds.filter(s => s.status !== 'unused').length;

    const handleCreateBatch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(`${API_BASE}/create-batch`, { ...form, manufacturer_email: email });
            toast.success('Batch created & Secured on Blockchain!');
            setForm({ seed_name: '', batch_number: '', quantity: 1 });
            setActiveTab('list');
            fetchMySeeds(); // Refresh list
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create batch');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page" style={{ paddingTop: '120px', background: '#f8fafc', minHeight: '90vh' }}>
            <div className="container">
                {/* Stats Row */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
                            <PackagePlus size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Total Seeds</h4>
                            <p>{totalSeeds}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                            <List size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Total Batches</h4>
                            <p>{totalBatches}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ffedd5', color: '#ea580c' }}>
                            <ExternalLink size={28} />
                        </div>
                        <div className="stat-content">
                            <h4>Verified / Used</h4>
                            <p>{verifiedSeeds}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Actions */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                    <button
                        className={activeTab === 'create' ? 'primary' : ''}
                        style={{ background: activeTab !== 'create' && 'white', color: activeTab !== 'create' && 'var(--text-muted)' }}
                        onClick={() => setActiveTab('create')}
                    >
                        + Create New Batch
                    </button>
                    <button
                        className={activeTab === 'list' ? 'primary' : ''}
                        style={{ background: activeTab !== 'list' && 'white', color: activeTab !== 'list' && 'var(--text-muted)' }}
                        onClick={() => setActiveTab('list')}
                    >
                        View Seed Inventory
                    </button>
                </div>

                {activeTab === 'create' ? (
                    <div className="card">
                        <h2 style={{ marginBottom: '20px', color: 'var(--secondary)' }}>Generate Secure Seeds</h2>
                        <form onSubmit={handleCreateBatch}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label>Seed Variety / Name</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Sonalika Wheat"
                                        required
                                        value={form.seed_name}
                                        onChange={(e) => setForm({ ...form, seed_name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label>Batch Number</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. BATCH-2024-001"
                                        required
                                        value={form.batch_number}
                                        onChange={(e) => setForm({ ...form, batch_number: e.target.value })}
                                    />
                                </div>
                            </div>

                            <label>Quantity (Number of Bags)</label>
                            <input
                                type="number"
                                min="1"
                                max="50"
                                required
                                value={form.quantity}
                                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                                style={{ maxWidth: '200px' }}
                            />

                            <div style={{ marginTop: '20px', padding: '15px', background: '#f0fdf4', borderRadius: '12px', border: '1px dashed #22c55e', color: '#166534', fontSize: '0.9rem' }}>
                                <span style={{ marginRight: '8px' }}>🔒</span>
                                <strong>Security Note:</strong> UIDs are cryptographically generated and immediately hashed onto the Ethereum Blockchain.
                            </div>

                            <button type="submit" className="primary" style={{ width: '100%', marginTop: '30px' }} disabled={loading}>
                                {loading ? 'Interacting with Smart Contract...' : 'GENERATE & MINT ON BLOCKCHAIN'}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div>
                        {/* Batch Progress Overview */}
                        <div style={{ marginBottom: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                            {Array.from(new Set(mySeeds.map(s => s.batch_number))).map(batchNo => {
                                const batchSeeds = mySeeds.filter(s => s.batch_number === batchNo);
                                const total = batchSeeds.length;
                                const used = batchSeeds.filter(s => s.status !== 'unused').length;
                                const percent = Math.round((used / total) * 100);
                                const variety = batchSeeds[0]?.seed_name || 'Unknown';

                                return (
                                    <div key={batchNo} className="card" style={{ padding: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                            <div>
                                                <h4 style={{ margin: 0, color: 'var(--secondary)' }}>{batchNo}</h4>
                                                <small style={{ color: 'var(--text-muted)' }}>{variety}</small>
                                            </div>
                                            <span className="badge neutral">{total} Bags</span>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px' }}>
                                            <span>Sales / Verifications</span>
                                            <span>{percent}% ({used}/{total})</span>
                                        </div>
                                        <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${percent}%`, height: '100%', background: '#0284c7', borderRadius: '4px' }}></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="premium-table-container">
                            <table className="premium-table">
                                <thead>
                                    <tr>
                                        <th>UID</th>
                                        <th>Seed Name</th>
                                        <th>Batch</th>
                                        <th>Status</th>
                                        <th>Blockchain Tx</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mySeeds.map((seed, i) => (
                                        <tr key={i}>
                                            <td style={{ fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--primary-dark)' }}>{seed.uid}</td>
                                            <td>{seed.seed_name}</td>
                                            <td><span style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem' }}>{seed.batch_number}</span></td>
                                            <td>
                                                <span className={`badge ${seed.status === 'unused' ? 'success' : 'warning'}`}>
                                                    {seed.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px',
                                                    color: '#0284c7',
                                                    cursor: 'pointer',
                                                    fontSize: '0.85rem'
                                                }} title={seed.blockchain_tx}>
                                                    <ExternalLink size={14} />
                                                    {seed.blockchain_tx ? seed.blockchain_tx.substring(0, 10) + '...' : 'Pending'}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {mySeeds.length === 0 && (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                                No seeds generated yet. Start by creating a batch.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManufacturerDashboard;
