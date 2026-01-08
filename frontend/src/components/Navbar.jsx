import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout, Menu, X, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // Check if current route is a dashboard
  const isDashboard = ['/admin', '/manufacturer', '/farmer'].some(path => location.pathname.startsWith(path));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled || isDashboard ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={() => setIsMobileMenuOpen(false)}>
          <Sprout size={32} />
          <span>SeedGuard</span>
        </Link>

        {/* Dashboard Specific Minimal Nav */}
        {isDashboard ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{
              color: 'white',
              fontWeight: '600',
              background: 'rgba(255,255,255,0.15)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              display: window.innerWidth < 768 ? 'none' : 'block'
            }}>
              {role === 'admin' ? 'Admin Panel' : (role === 'manufacturer' ? 'Manufacturer Portal' : 'Farmer Dashboard')}
            </span>
            <button
              onClick={handleLogout}
              className="nav-btn-logout"
              style={{
                background: '#ef4444',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        ) : (
          /* Public / Standard Nav */
          <>
            {/* Desktop Menu */}
            <div className="nav-menu-desktop">
              <Link to="/">Home</Link>
              <a href="#how-it-works">How It Works</a>
              <a href="#features">Features</a>
              {token && <Link to="/farmer">Verify Seed</Link>}
              <div className="nav-divider"></div>
              {!token ? (
                <>
                  <Link to="/login" className="nav-link-login">Login</Link>
                  <Link to="/signup" className="nav-btn-signup">Get Started</Link>
                </>
              ) : (
                <>
                  {role === 'manufacturer' && <Link to="/manufacturer">Manufacturer</Link>}
                  {role === 'admin' && <Link to="/admin">Admin</Link>}
                  {role === 'farmer' && <Link to="/farmer">Dashboard</Link>}
                  <button onClick={handleLogout} className="nav-btn-logout">Logout</button>
                </>
              )}
            </div>

            {/* Mobile Toggle */}
            <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu (Only for Public Pages) */}
      {!isDashboard && (
        <div className={`nav-menu-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How It Works</a>
          <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
          <div className="nav-mobile-auth">
            {!token ? (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                <Link to="/signup" className="nav-btn-signup" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
              </>
            ) : (
              <>
                {role === 'manufacturer' && <Link to="/manufacturer" onClick={() => setIsMobileMenuOpen(false)}>Manufacturer Panel</Link>}
                {role === 'admin' && <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>}
                <button onClick={handleLogout} className="nav-btn-logout" style={{ background: '#ef4444', border: 'none', marginTop: '10px' }}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 20px 0;
          background: transparent;
        }
        .navbar.scrolled {
          background: var(--secondary);
          padding: 12px 0;
          box-shadow: var(--shadow-medium);
        }
        .nav-container {
          max-width: 100%;
          padding: 0 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: white;
          font-weight: 800;
          font-size: 1.5rem;
        }
        .navbar:not(.scrolled) .nav-brand {
          color: var(--secondary);
        }
        .nav-brand svg { color: var(--primary); }
        
        .nav-menu-desktop {
          display: flex;
          align-items: center;
          gap: 30px;
        }
        .nav-menu-desktop a {
          text-decoration: none;
          color: rgba(255,255,255,0.9);
          font-weight: 600;
          font-size: 0.95rem;
          transition: color 0.3s;
        }
        .navbar:not(.scrolled) .nav-menu-desktop a {
          color: var(--text);
        }
        .nav-menu-desktop a:hover { color: var(--primary) !important; }
        
        .nav-divider { width: 1px; height: 20px; background: rgba(255,255,255,0.2); }
        .navbar:not(.scrolled) .nav-divider { background: rgba(0,0,0,0.1); }
        
        .nav-link-login { margin-right: 10px; }
        .nav-btn-signup {
          background: var(--primary);
          color: white !important;
          padding: 10px 24px;
          border-radius: var(--radius-button);
          font-weight: 700;
          transition: transform 0.3s;
        }
        .nav-btn-signup:hover { transform: scale(1.05); }
        
        .nav-btn-logout {
          background: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 8px 20px;
          border-radius: var(--radius-button);
          cursor: pointer;
        }

        .mobile-toggle { display: none; background: none; border: none; color: white; cursor: pointer; }
        .navbar:not(.scrolled) .mobile-toggle { color: var(--secondary); }

        .nav-menu-mobile {
          position: fixed;
          top: 0;
          right: -100%;
          width: 80%;
          height: 100vh;
          background: var(--secondary);
          display: flex;
          flex-direction: column;
          padding: 100px 40px;
          gap: 25px;
          transition: right 0.4s cubic-bezier(0.77,0.2,0.05,1.0);
          z-index: 999;
          box-shadow: -10px 0 30px rgba(0,0,0,0.1);
        }
        .nav-menu-mobile.open { right: 0; }
        .nav-menu-mobile a {
          color: white;
          text-decoration: none;
          font-size: 1.2rem;
          font-weight: 600;
        }
        .nav-mobile-auth { margin-top: 20px; display: flex; flex-direction: column; gap: 20px; }

        @media (max-width: 768px) {
          .nav-menu-desktop { display: none; }
          .mobile-toggle { display: block; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
