import React from 'react';
import { Sprout, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-v2">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <div className="footer-logo">
              <Sprout size={32} />
              <span>SeedGuard</span>
            </div>
            <p className="footer-desc">
              Empowering farmers with blockchain transparency to ensure seed quality
              and harvest success across the nation.
            </p>
            <div className="footer-socials">
              <a href="#"><Facebook size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="/farmer">Verify Seed</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Account</h4>
              <ul>
                <li><a href="/login">Login</a></li>
                <li><a href="/signup">Signup</a></li>
                <li><a href="/admin">Admin Portal</a></li>
                <li><a href="/manufacturer">Manufacturer</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="footer-contact">
                <li><Mail size={16} /> support@seedguard.in</li>
                <li><Phone size={16} /> +91 1800-SEED-SAFE</li>
                <li><MapPin size={16} /> Krishi Bhawan, New Delhi</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SeedGuard. All rights reserved. <span>Built for Farmers</span></p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .footer-v2 { background: var(--secondary); color: white; padding: 60px 20px 30px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .footer-grid { display: grid; grid-template-columns: 1.2fr 2fr; gap: 40px; margin-bottom: 40px; }
        
        .footer-logo { display: flex; align-items: center; gap: 10px; font-size: 1.6rem; font-weight: 800; color: white; margin-bottom: 15px; }
        .footer-logo svg { color: var(--primary); }
        .footer-desc { color: rgba(255,255,255,0.7); line-height: 1.6; font-size: 0.95rem; margin-bottom: 20px; max-width: 320px; }
        .footer-socials { display: flex; gap: 12px; }
        .footer-socials a { 
          width: 36px; 
          height: 36px; 
          background: rgba(255,255,255,0.05); 
          color: white; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          border-radius: 50%;
          transition: all 0.3s;
        }
        .footer-socials a:hover { background: var(--primary); transform: translateY(-3px); }
        
        .footer-links-group { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .footer-col h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 15px; position: relative; padding-bottom: 8px; border-bottom: 2px solid rgba(255,255,255,0.1); width: fit-content; }
        .footer-col h4::after { content: ""; position: absolute; left: 0; bottom: -2px; width: 100%; height: 2px; background: var(--primary); }
        .footer-col ul { list-style: none; padding: 0; margin: 0; }
        .footer-col ul li { margin-bottom: 10px; }
        .footer-col ul li a { text-decoration: none; color: rgba(255,255,255,0.7); transition: color 0.3s; font-size: 0.95rem; }
        .footer-col ul li a:hover { color: var(--primary); }
        
        .footer-contact li { display: flex; align-items: flex-start; gap: 10px; color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-bottom: 12px; }
        .footer-contact svg { color: var(--primary); margin-top: 3px; flex-shrink: 0; }
        
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.05); padding-top: 30px; text-align: center; color: rgba(255,255,255,0.5); font-size: 0.85rem; }
        .footer-bottom span { color: var(--primary); font-weight: 600; margin-left: 5px; }

        @media (max-width: 992px) {
          .footer-grid { grid-template-columns: 1fr; gap: 40px; }
          .footer-links-group { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
          .footer-logo { margin-bottom: 10px; }
        }
      `}} />
    </footer>
  );
};

export default Footer;
