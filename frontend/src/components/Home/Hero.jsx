import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={18} />
            <span>Trusted by 5000+ Farmers</span>
          </div>
          <h1 className="hero-title">
            Protect Farmers from <br />
            <span className="text-highlight">Fake Seeds</span>
          </h1>
          <p className="hero-subtitle">
            Secure your harvest with SeedGuard. Our blockchain-powered platform
            ensures every seed bag is authentic using simple UID verification.
          </p>
          <div className="hero-actions">
            <Link to={localStorage.getItem('token') ? "/farmer" : "/login"} className="hero-btn-primary">
              Verify Seed <ChevronRight size={20} />
            </Link>
            {!localStorage.getItem('token') && (
              <Link to="/signup" className="hero-btn-secondary">
                Get Started
              </Link>
            )}
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-img-card">
            <img
              src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1000&auto=format&fit=crop"
              alt="Farmer with seeds"
              className="hero-main-img"
            />
            <div className="floating-card c1">
              <div className="icon-box"><ShieldCheck size={24} /></div>
              <div>
                <h6>100% Secure</h6>
                <p>Blockchain Verified</p>
              </div>
            </div>
          </div>
          <div className="hero-bg-shape"></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero {
          padding: 120px 20px 80px;
          background: linear-gradient(135deg, var(--secondary-soft) 0%, #ffffff 100%);
          min-height: 80vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 40px;
          align-items: center;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          padding: 6px 14px;
          border-radius: 100px;
          color: var(--primary-dark);
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 20px;
          box-shadow: var(--shadow-soft);
          border: 1px solid rgba(34, 197, 94, 0.1);
        }
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--secondary);
          margin-bottom: 20px;
        }
        .text-highlight { color: var(--primary); }
        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 500px;
          margin-bottom: 35px;
        }
        .hero-actions { display: flex; gap: 15px; }
        .hero-btn-primary {
          background: var(--primary);
          color: white;
          text-decoration: none;
          padding: 14px 32px;
          border-radius: var(--radius-button);
          font-weight: 700;
          font-size: 1.05rem;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 8px 16px rgba(34, 197, 94, 0.2);
          transition: all 0.3s;
        }
        .hero-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(34, 197, 94, 0.3); }
        
        .hero-btn-secondary {
          background: white;
          color: var(--secondary);
          text-decoration: none;
          padding: 14px 32px;
          border-radius: var(--radius-button);
          font-weight: 700;
          font-size: 1.05rem;
          border: 2px solid #e2e8f0;
          transition: all 0.3s;
        }
        .hero-btn-secondary:hover { background: #f8fafc; border-color: #cbd5e1; }

        .hero-image-wrapper { position: relative; }
        .hero-img-card {
          position: relative;
          z-index: 2;
          border-radius: 24px;
          padding: 12px;
          background: white;
          box-shadow: var(--shadow-lg);
        }
        .hero-main-img {
          width: 100%;
          border-radius: 18px;
          display: block;
        }
        .hero-bg-shape {
          position: absolute;
          top: -10%;
          right: -10%;
          width: 100%;
          height: 100%;
          background: var(--primary);
          opacity: 0.1;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          z-index: 1;
        }
        .floating-card {
          position: absolute;
          background: white;
          padding: 12px 18px;
          border-radius: 16px;
          box-shadow: var(--shadow-medium);
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 3;
        }
        .c1 { bottom: -15px; left: -15px; }
        .icon-box {
          background: var(--secondary-soft);
          color: var(--primary);
          padding: 8px;
          border-radius: 10px;
        }
        .floating-card h6 { margin: 0; font-size: 0.9rem; color: var(--secondary); font-weight: 700; }
        .floating-card p { margin: 0; font-size: 0.8rem; color: var(--text-muted); }

        @media (max-width: 992px) {
          .hero-title { font-size: 2.8rem; }
          .hero-container { grid-template-columns: 1fr; text-align: center; }
          .hero-content { display: flex; flex-direction: column; align-items: center; }
          .hero-image-wrapper { max-width: 450px; margin: 40px auto 0; }
        }
        @media (max-width: 576px) {
          .hero { padding-top: 100px; padding-bottom: 60px; }
          .hero-title { font-size: 2.2rem; }
          .hero-actions { flex-direction: column; width: 100%; }
          .hero-btn-primary, .hero-btn-secondary { justify-content: center; }
          .floating-card { display: none; }
        }
      `}} />
    </section>
  );
};

export default Hero;
