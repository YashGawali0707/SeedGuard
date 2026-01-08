import React from 'react';
import { Link } from 'react-router-dom';
import { User, Factory, ShieldAlert, ArrowRight } from 'lucide-react';

const UserPortals = () => {
    const portals = [
        {
            role: "Farmer Portal",
            icon: <User size={48} />,
            desc: "Instant UID-based seed verification. Protect your farm from counterfeit seeds using blockchain security.",
            link: "/farmer",
            color: "var(--primary)"
        },
        {
            role: "Manufacturer Portal",
            icon: <Factory size={48} />,
            desc: "Generate and manage unique seed UIDs. Securely record batch details on the immutable blockchain ledger.",
            link: "/manufacturer",
            color: "var(--secondary)"
        },
        {
            role: "Admin Control",
            icon: <ShieldAlert size={48} />,
            desc: "Verify manufacturers and monitor system-wide logs. Ensuring only trusted entities participate in the ecosystem.",
            link: "/admin",
            color: "#1e293b"
        }
    ];

    return (
        <section id="portals" className="portals-section">
            <div className="container">
                <div className="section-head text-center">
                    <h6 className="sub-title">USER PORTALS</h6>
                    <h2 className="main-title">Three Dedicated <span>Panels</span></h2>
                    <p className="head-desc">Seamlessly designed interfaces for every stakeholder in the seed supply chain.</p>
                </div>

                <div className="portals-grid">
                    {portals.map((portal, index) => (
                        <div key={index} className="portal-card">
                            <div className="portal-icon" style={{ color: portal.color }}>
                                {portal.icon}
                            </div>
                            <h3>{portal.role}</h3>
                            <p>{portal.desc}</p>
                            <Link to={localStorage.getItem('token') ? portal.link : "/login"} className="portal-btn">
                                Access Panel <ArrowRight size={18} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .portals-section { padding: 80px 20px; background: white; }
        .container { max-width: 1200px; margin: 0 auto; }
        .portals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }
        .portal-card {
          background: #f8fafc;
          padding: 40px;
          border-radius: var(--radius-card);
          border: 1px solid #e2e8f0;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .portal-card:hover {
          transform: translateY(-10px);
          background: white;
          box-shadow: var(--shadow-lg);
          border-color: var(--primary);
        }
        .portal-icon {
          margin-bottom: 25px;
          transition: transform 0.3s;
        }
        .portal-card:hover .portal-icon { transform: scale(1.1); }
        .portal-card h3 { font-size: 1.5rem; color: var(--secondary); margin-bottom: 15px; font-weight: 800; }
        .portal-card p { color: var(--text-muted); line-height: 1.6; margin-bottom: 30px; font-size: 1rem; }
        
        .portal-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--primary);
          text-decoration: none;
          font-weight: 700;
          font-size: 1.05rem;
          padding: 10px 20px;
          border: 2px solid transparent;
          border-radius: 12px;
          transition: all 0.3s;
        }
        .portal-card:hover .portal-btn {
          background: var(--primary);
          color: white;
        }

        @media (max-width: 768px) {
          .portals-grid { grid-template-columns: 1fr; }
          .portal-card { padding: 30px; }
        }
      `}} />
        </section>
    );
};

export default UserPortals;
