import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-banner">
                    <div className="cta-content">
                        <h2>Start Verifying Seeds Today</h2>
                        <p>
                            Join thousands of farmers protecting their harvest with blockchain security.
                            Simple, fast, and 100% reliable verification at your fingertips.
                        </p>
                        <div className="cta-btns">
                            <Link to={localStorage.getItem('token') ? "/farmer" : "/login"} className="cta-btn-primary">
                                Verify Now <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                    <div className="cta-decoration">
                        <ShieldCheck size={200} className="cta-shield-bg" />
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .cta-section { padding: 40px 20px; background: white; }
        .container { max-width: 1200px; margin: 0 auto; }
        .cta-banner {
          background: var(--secondary);
          border-radius: 24px;
          padding: 60px 50px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .cta-content { position: relative; z-index: 2; max-width: 550px; }
        .cta-content h2 { font-size: 2.8rem; color: white; margin-bottom: 15px; font-weight: 800; line-height: 1.2; }
        .cta-content p { font-size: 1.1rem; color: rgba(255,255,255,0.8); margin-bottom: 30px; line-height: 1.5; }
        
        .cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--primary);
          color: white;
          text-decoration: none;
          padding: 14px 32px;
          border-radius: var(--radius-button);
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.3s;
          box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        }
        .cta-btn-primary:hover { transform: scale(1.05); background: white; color: var(--secondary); }
        
        .cta-decoration { position: absolute; right: -20px; top: 50%; transform: translateY(-50%); opacity: 0.1; }
        .cta-shield-bg { color: white; }

        @media (max-width: 992px) {
          .cta-banner { padding: 40px; text-align: center; flex-direction: column; }
          .cta-content { max-width: 100%; }
          .cta-content h2 { font-size: 2.22rem; }
          .cta-decoration { display: none; }
        }
      `}} />
        </section>
    );
};

export default CTA;
