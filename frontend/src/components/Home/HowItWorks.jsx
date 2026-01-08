import React from 'react';
import { UserPlus, ShieldCheck, Search } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserPlus size={40} />,
      title: "Manufacturer Registration",
      desc: "Authentic manufacturers register their profiles and get verified by the system administrator to ensure only quality sources enter the blockchain."
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "Secure Blockchain Storage",
      desc: "Every seed bag is assigned a unique UID which is permanently stored on an immutable blockchain ledger, making it impossible to duplicate."
    },
    {
      icon: <Search size={40} />,
      title: "Farmer Instant Check",
      desc: "Farmers can instantly verify their seed bags using the UID on our dashboard, ensuring they get exactly what they paid for."
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-head text-center">
          <h6 className="sub-title">PROCESS FLOW</h6>
          <h2 className="main-title">How It <span>Works</span></h2>
          <p className="head-desc">A simple 3-step process to ensure seed authenticity for every farmer.</p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-item">
              <div className="step-visual">
                <div className="step-icon-inner">{step.icon}</div>
                <div className="step-number">{index + 1}</div>
              </div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .how-it-works { padding: 80px 20px; background: var(--surface); position: relative; }
        .container { max-width: 1200px; margin: 0 auto; }
        .text-center { text-align: center; }
        .section-head { margin-bottom: 50px; }
        .sub-title { color: var(--primary); font-weight: 800; letter-spacing: 2px; margin-bottom: 8px; text-transform: uppercase; font-size: 0.9rem; }
        .main-title { font-size: 2.5rem; color: var(--secondary); font-weight: 800; }
        .main-title span { color: var(--primary); }
        .head-desc { 
          max-width: 550px; 
          margin: 15px auto 0; 
          color: var(--text-muted); 
          font-size: 1rem; 
        }
        
        .steps-container {
          display: flex;
          flex-direction: column;
          gap: 40px;
          position: relative;
          max-width: 900px;
          margin: 0 auto;
        }
        .steps-container::before {
          content: "";
          position: absolute;
          left: 45px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--primary);
          opacity: 0.1;
          z-index: 1;
        }
        
        .step-item {
          display: flex;
          align-items: center;
          gap: 40px;
          position: relative;
          z-index: 2;
        }
        .step-visual {
          flex-shrink: 0;
          position: relative;
        }
        .step-icon-inner {
          width: 90px;
          height: 90px;
          background: white;
          color: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-medium);
          border: 3px solid var(--secondary-soft);
        }
        .step-icon-inner svg { width: 32px; height: 32px; }
        .step-number {
          position: absolute;
          top: -5px;
          right: -5px;
          width: 32px;
          height: 32px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1rem;
          border: 3px solid white;
        }
        .step-content h4 { font-size: 1.4rem; color: var(--secondary); margin-bottom: 10px; font-weight: 700; }
        .step-content p { color: var(--text-muted); line-height: 1.6; font-size: 1rem; }

        @media (max-width: 768px) {
          .steps-container::before { left: 35px; }
          .step-item { flex-direction: column; align-items: flex-start; gap: 20px; }
          .step-icon-inner { width: 70px; height: 70px; }
          .step-icon-inner svg { width: 28px; height: 28px; }
          .step-content h4 { font-size: 1.25rem; }
        }
      `}} />
    </section>
  );
};

export default HowItWorks;
