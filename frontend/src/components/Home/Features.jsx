import React from 'react';
import { Fingerprint, Lock, ShieldCheck, Smartphone } from 'lucide-react';

const Features = () => {
  const feats = [
    {
      icon: <Fingerprint size={28} />,
      title: "Unique UID System",
      desc: "Each bag has a unique identifier, impossible to replicate or tamper with by unauthorized parties."
    },
    {
      icon: <Lock size={28} />,
      title: "Blockchain Ledger",
      desc: "Tamper-proof storage ensures absolute data integrity and trust between manufacturers and farmers."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Secure Verification",
      desc: "Instant verification process that confirms the origin and quality of seeds in real-time."
    },
    {
      icon: <Smartphone size={28} />,
      title: "Farmer Friendly",
      desc: "Designed specifically for ease of use in the field, working perfectly on any mobile device."
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-head">
          <h6 className="sub-title">WHY CHOOSE US</h6>
          <h2 className="main-title">Modern Features for <br /> <span>Secure Farming</span></h2>
        </div>

        <div className="features-grid">
          {feats.map((f, i) => (
            <div key={i} className="feat-card">
              <div className="feat-icon-box">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .features { padding: 60px 20px; background: white; }
        .container { max-width: 1200px; margin: 0 auto; }
        .section-head { text-align: center; margin-bottom: 40px; }
        .sub-title { color: var(--primary); font-weight: 800; letter-spacing: 2px; margin-bottom: 8px; text-transform: uppercase; font-size: 0.9rem; }
        .main-title { font-size: 2.5rem; color: var(--secondary); line-height: 1.2; font-weight: 800; }
        .main-title span { color: var(--primary); }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 25px;
        }
        .feat-card {
          background: #ffffff;
          padding: 35px 30px;
          border-radius: var(--radius-card);
          border: 1px solid #f1f5f9;
          box-shadow: var(--shadow-soft);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .feat-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--primary);
          transform: scaleX(0);
          transition: transform 0.3s;
          transform-origin: left;
        }
        .feat-card:hover { 
          transform: translateY(-8px); 
          box-shadow: var(--shadow-lg);
          border-color: transparent;
        }
        .feat-card:hover::before { transform: scaleX(1); }
        
        .feat-icon-box {
          width: 55px;
          height: 55px;
          background: var(--secondary-soft);
          color: var(--primary);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        .feat-card h4 { font-size: 1.25rem; color: var(--secondary); margin-bottom: 12px; font-weight: 700; }
        .feat-card p { color: var(--text-muted); line-height: 1.6; font-size: 0.95rem; }

        @media (max-width: 768px) {
          .main-title { font-size: 2rem; }
          .feat-card { padding: 30px 20px; }
        }
      `}} />
    </section>
  );
};

export default Features;
