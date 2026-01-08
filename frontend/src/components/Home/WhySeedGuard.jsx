import React from 'react';
import { AlertCircle, TrendingDown, Users } from 'lucide-react';

const WhySeedGuard = () => {
    return (
        <section className="why-seedguard">
            <div className="container">
                <div className="why-row">
                    <div className="why-img-area">
                        <div className="img-stack">
                            <img
                                src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=1000&auto=format&fit=crop"
                                alt="Agriculture field"
                                className="main-why-img"
                            />
                            <div className="stat-overlay">
                                <h3>30%</h3>
                                <p>Fake seeds in market</p>
                            </div>
                        </div>
                    </div>
                    <div className="why-text-area">
                        <h6 className="sub-title">THE PROBLEM</h6>
                        <h2 className="main-title">Why <span>SeedGuard?</span></h2>
                        <p className="section-p">
                            Fake seeds are a silent killer of agricultural productivity. Every year,
                            millions of farmers lose their entire harvest due to low-quality,
                            counterfeit seeds that look identical to real ones but fail in the field.
                        </p>

                        <div className="problem-points">
                            <div className="p-point">
                                <div className="p-icon"><TrendingDown size={24} /></div>
                                <div>
                                    <h5>Massive Yield Losses</h5>
                                    <p>Counterfeit seeds lead to poor germination and weak crops.</p>
                                </div>
                            </div>
                            <div className="p-point">
                                <div className="p-icon"><AlertCircle size={24} /></div>
                                <div>
                                    <h5>Financial Debt</h5>
                                    <p>Farmers invest their life savings only to face complete failure.</p>
                                </div>
                            </div>
                            <div className="p-point">
                                <div className="p-icon"><Users size={24} /></div>
                                <div>
                                    <h5>Lack of Trust</h5>
                                    <p>No simple way for a farmer to know if the seed is genuine.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .why-seedguard { padding: 120px 20px; background: white; }
        .container { max-width: 1200px; margin: 0 auto; }
        .why-row { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        
        .why-img-area { position: relative; }
        .img-stack { position: relative; border-radius: 30px; overflow: visible; }
        .main-why-img { width: 100%; border-radius: 30px; box-shadow: var(--shadow-lg); }
        .stat-overlay {
          position: absolute;
          bottom: -30px;
          right: -30px;
          background: var(--primary);
          color: white;
          padding: 30px;
          border-radius: 24px;
          box-shadow: var(--shadow-lg);
          text-align: center;
        }
        .stat-overlay h3 { font-size: 2.5rem; font-weight: 800; margin: 0; }
        .stat-overlay p { margin: 5px 0 0; font-weight: 600; font-size: 0.9rem; }

        .why-text-area .sub-title { color: var(--primary); font-weight: 800; letter-spacing: 2px; margin-bottom: 10px; }
        .why-text-area .main-title { font-size: 3rem; color: var(--secondary); font-weight: 800; margin-bottom: 25px; }
        .why-text-area .main-title span { color: var(--primary); }
        .section-p { font-size: 1.1rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 40px; }
        
        .problem-points { display: flex; flex-direction: column; gap: 30px; }
        .p-point { display: flex; gap: 20px; align-items: flex-start; }
        .p-icon {
          background: var(--secondary-soft);
          color: var(--primary);
          padding: 12px;
          border-radius: 12px;
          flex-shrink: 0;
        }
        .p-point h5 { font-size: 1.25rem; color: var(--secondary); margin-bottom: 5px; font-weight: 700; }
        .p-point p { color: var(--text-muted); font-size: 1rem; margin: 0; }

        @media (max-width: 992px) {
          .why-row { grid-template-columns: 1fr; gap: 60px; }
          .why-img-area { order: 2; max-width: 500px; margin: 0 auto; }
          .stat-overlay { right: 0; bottom: -20px; }
        }
        @media (max-width: 576px) {
          .why-text-area .main-title { font-size: 2.2rem; }
        }
      `}} />
        </section>
    );
};

export default WhySeedGuard;
